package com.LibraryManagementSystem.demo.service;

import com.LibraryManagementSystem.demo.dto.AuthResponse;
import com.LibraryManagementSystem.demo.dto.LoginRequest;
import com.LibraryManagementSystem.demo.dto.RegisterRequest;
import com.LibraryManagementSystem.demo.exception.DuplicateResourceException;
import com.LibraryManagementSystem.demo.exception.ResourceNotFoundException;
import com.LibraryManagementSystem.demo.model.Member;
import com.LibraryManagementSystem.demo.model.Role;
import com.LibraryManagementSystem.demo.repository.MemberRepository;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final MemberRepository memberRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    public AuthService(
            MemberRepository memberRepository,
            PasswordEncoder passwordEncoder,
            AuthenticationManager authenticationManager,
            JwtService jwtService) {

        this.memberRepository = memberRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
    }

    // REGISTER: creates a Member with password and MEMBER role
    @Transactional
    public AuthResponse register(RegisterRequest request) {
        return toResponse(createMember(request));
    }

    @Transactional
    public Member createMember(RegisterRequest request) {

        String email = normalizeEmail(request.email());
        String name = request.name().trim();

        if (memberRepository.existsByEmailIgnoreCase(email)) {
            throw new DuplicateResourceException("Email already registered");
        }

        String rollNo = request.rollNo().trim();
        if (memberRepository.existsByRollNoIgnoreCase(rollNo)) {
            throw new DuplicateResourceException("Roll number already registered");
        }

        Member member = new Member();
        member.setStudentName(name);
        member.setRollNo(rollNo);
        member.setBranch(request.branch().trim());
        member.setPhone(request.phone().trim());
        member.setEmail(email);
        member.setPassword(passwordEncoder.encode(request.password()));
        member.setRole(Role.MEMBER);

        return memberRepository.save(member);
    }

    // LOGIN: wrong email/password throws BadCredentialsException (handled -> 401)
    public AuthResponse login(LoginRequest request) {

        String email = normalizeEmail(request.email());

        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        email,
                        request.password()
                )
        );

        Member member = memberRepository
                .findByEmailIgnoreCase(email)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found")
                );

        return toResponse(member);
    }

    private AuthResponse toResponse(Member member) {
        return new AuthResponse(
                jwtService.generateToken(member),
                "Bearer",
                member.getEmail(),
                member.getRole().name(),
                member.getStudentName()
        );
    }

    private String normalizeEmail(String email) {
        return email.trim().toLowerCase();
    }
}
