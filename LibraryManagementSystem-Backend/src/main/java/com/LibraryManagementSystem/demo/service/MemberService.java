package com.LibraryManagementSystem.demo.service;

import com.LibraryManagementSystem.demo.exception.BadRequestException;
import com.LibraryManagementSystem.demo.exception.DuplicateResourceException;
import com.LibraryManagementSystem.demo.exception.ResourceNotFoundException;
import com.LibraryManagementSystem.demo.model.Member;
import com.LibraryManagementSystem.demo.repository.BorrowRecordRepository;
import com.LibraryManagementSystem.demo.repository.MemberRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class MemberService {

    private final MemberRepository memberRepository;
    private final BorrowRecordRepository borrowRecordRepository;

    public MemberService(
            MemberRepository memberRepository,
            BorrowRecordRepository borrowRecordRepository) {

        this.memberRepository = memberRepository;
        this.borrowRecordRepository = borrowRecordRepository;
    }

    public List<Member> getAllMember() {
        return memberRepository.findAll();
    }

    public Member getMemberById(Long id) {
        return findMember(id);
    }

    @Transactional
    public void deleteMember(Long id) {

        Member member = findMember(id);

        if (borrowRecordRepository.existsByMember_Id(id)) {
            throw new BadRequestException(
                    "This member has borrow records and cannot be deleted");
        }

        memberRepository.delete(member);
    }

    @Transactional
    public Member updateMember(Long id, Member member) {

        Member existingMember = findMember(id);

        normalize(member);

        if (memberRepository.existsByEmailIgnoreCaseAndIdNot(member.getEmail(), id)) {
            throw new DuplicateResourceException("Another member already uses this email");
        }

        if (memberRepository.existsByRollNoIgnoreCaseAndIdNot(member.getRollNo(), id)) {
            throw new DuplicateResourceException("Another member already uses this roll number");
        }

        // If this member has a login account (password set), email cannot be changed
        boolean emailChanged =
                !existingMember.getEmail().equalsIgnoreCase(member.getEmail());

        if (emailChanged && existingMember.getPassword() != null) {
            throw new BadRequestException(
                    "This member has a login account, so the email cannot be changed");
        }

        existingMember.setStudentName(member.getStudentName());
        existingMember.setRollNo(member.getRollNo());
        existingMember.setBranch(member.getBranch());
        existingMember.setPhone(member.getPhone());
        existingMember.setEmail(member.getEmail());

        return memberRepository.save(existingMember);
    }

    private Member findMember(Long id) {
        return memberRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Member not found with id " + id));
    }

    private void normalize(Member member) {
        member.setStudentName(member.getStudentName().trim());
        member.setRollNo(member.getRollNo().trim());
        member.setBranch(member.getBranch().trim());
        member.setPhone(member.getPhone().trim());
        member.setEmail(member.getEmail().trim().toLowerCase());
    }
}
