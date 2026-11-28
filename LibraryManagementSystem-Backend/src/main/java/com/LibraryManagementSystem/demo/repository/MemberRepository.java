package com.LibraryManagementSystem.demo.repository;

import com.LibraryManagementSystem.demo.model.Member;
import com.LibraryManagementSystem.demo.model.Role;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface MemberRepository extends JpaRepository<Member, Long> {

    Optional<Member> findByEmailIgnoreCase(String email);

    Optional<Member> findFirstByEmailIgnoreCase(String email);

    boolean existsByEmailIgnoreCase(String email);

    boolean existsByRollNoIgnoreCase(String rollNo);

    boolean existsByEmailIgnoreCaseAndIdNot(String email, Long id);

    boolean existsByRollNoIgnoreCaseAndIdNot(String rollNo, Long id);

    boolean existsByRole(Role role);
}
