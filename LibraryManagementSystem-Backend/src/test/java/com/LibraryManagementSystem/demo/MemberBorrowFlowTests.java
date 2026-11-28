package com.LibraryManagementSystem.demo;

import com.LibraryManagementSystem.demo.dto.AuthResponse;
import com.LibraryManagementSystem.demo.dto.LoginRequest;
import com.LibraryManagementSystem.demo.dto.RegisterRequest;
import com.LibraryManagementSystem.demo.model.Book;
import com.LibraryManagementSystem.demo.model.BorrowRecord;
import com.LibraryManagementSystem.demo.model.Member;
import com.LibraryManagementSystem.demo.model.Role;
import com.LibraryManagementSystem.demo.repository.BookRepository;
import com.LibraryManagementSystem.demo.repository.BorrowRecordRepository;
import com.LibraryManagementSystem.demo.repository.MemberRepository;
import com.LibraryManagementSystem.demo.service.AuthService;
import com.LibraryManagementSystem.demo.service.BorrowRecordService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

@SpringBootTest(properties = "app.jwt.secret=dGVzdC1qd3Qtc2VjcmV0LWtleS1mb3Itc3ByaW5nLWJvb3QtdGVzdHM=")
@Transactional
class MemberBorrowFlowTests {

    @Autowired
    private AuthService authService;

    @Autowired
    private BorrowRecordService borrowRecordService;

    @Autowired
    private BookRepository bookRepository;

    @Autowired
    private MemberRepository memberRepository;

    @Autowired
    private BorrowRecordRepository borrowRecordRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Test
    void publicAndAdminRegistrationCreateLoginReadyMemberAccounts() {
        String suffix = UUID.randomUUID().toString();
        String publicEmail = "public-" + suffix + "@example.test";
        String publicPassword = "public-password";

        AuthResponse publicRegistration = authService.register(
                request("Public Member", "PUBLIC-" + suffix, publicEmail, publicPassword));

        assertEquals("MEMBER", publicRegistration.role());
        assertNotNull(publicRegistration.token());
        assertEquals("MEMBER", authService.login(
                new LoginRequest(publicEmail, publicPassword)).role());

        String adminCreatedEmail = "admin-created-" + suffix + "@example.test";
        Member adminCreatedMember = authService.createMember(
                request("Admin Created", "ADMIN-" + suffix, adminCreatedEmail, "admin-password"));

        assertEquals(Role.MEMBER, adminCreatedMember.getRole());
        assertTrue(passwordEncoder.matches("admin-password", adminCreatedMember.getPassword()));
        assertEquals("MEMBER", authService.login(
                new LoginRequest(adminCreatedEmail, "admin-password")).role());
    }

    @Test
    void bothBorrowPathsHandleLegacyAvailabilityAndKeepReturnAndFineFlow() {
        Member member = memberRepository.saveAndFlush(
                createMember("borrow-" + UUID.randomUUID() + "@example.test"));
        Book book = new Book();
        book.setTitle("Flow Test Book");
        book.setAuthor("Test Author");
        book.setIsbn("ISBN-" + UUID.randomUUID());
        book.setCategory("Testing");
        book.setQuantity(1);
        book.setAvailable(null);
        book = bookRepository.saveAndFlush(book);

        BorrowRecord adminBorrow = borrowRecordService.borrowBook(
                book.getId(), member.getId(), LocalDate.now());
        assertEquals(0, bookRepository.findById(book.getId()).orElseThrow().getAvailable());

        borrowRecordService.returnBook(adminBorrow.getId(), adminUser());

        BorrowRecord memberBorrow = borrowRecordService.borrowBookForMember(
                member.getEmail(), book.getId(), LocalDate.now());
        assertEquals(0, bookRepository.findById(book.getId()).orElseThrow().getAvailable());

        memberBorrow.setDueDate(LocalDate.now().minusDays(1));
        borrowRecordRepository.saveAndFlush(memberBorrow);

        BorrowRecord returned = borrowRecordService.returnBook(memberBorrow.getId(), member);
        assertEquals(BorrowRecordService.STATUS_RETURNED, returned.getStatus());
        assertEquals(BorrowRecordService.FINE_PENDING, returned.getFinePaymentStatus());
        assertTrue(returned.getFineAmount().signum() > 0);
        assertEquals(1, bookRepository.findById(book.getId()).orElseThrow().getAvailable());

        BorrowRecord paid = borrowRecordService.payFine(returned.getId(), member);
        assertEquals(BorrowRecordService.FINE_PAID, paid.getFinePaymentStatus());
    }

    private RegisterRequest request(String name, String rollNo, String email, String password) {
        return new RegisterRequest(name, rollNo, "Testing", "1234567890", email, password);
    }

    private Member createMember(String email) {
        Member member = new Member();
        member.setStudentName("Borrow Test Member");
        member.setRollNo("BORROW-" + UUID.randomUUID());
        member.setBranch("Testing");
        member.setPhone("1234567890");
        member.setEmail(email);
        member.setPassword(passwordEncoder.encode("test-password"));
        member.setRole(Role.MEMBER);
        return member;
    }

    private Member adminUser() {
        Member admin = new Member();
        admin.setRole(Role.ADMIN);
        return admin;
    }
}
