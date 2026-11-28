package com.LibraryManagementSystem.demo.service;

import com.LibraryManagementSystem.demo.exception.BadRequestException;
import com.LibraryManagementSystem.demo.exception.ResourceNotFoundException;
import com.LibraryManagementSystem.demo.model.Book;
import com.LibraryManagementSystem.demo.model.BorrowRecord;
import com.LibraryManagementSystem.demo.model.Member;
import com.LibraryManagementSystem.demo.model.Role;
import com.LibraryManagementSystem.demo.repository.BookRepository;
import com.LibraryManagementSystem.demo.repository.BorrowRecordRepository;
import com.LibraryManagementSystem.demo.repository.MemberRepository;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;

@Service
public class BorrowRecordService {

    public static final String STATUS_BORROWED = "Borrowed";
    public static final String STATUS_RETURNED = "Returned";

    public static final String FINE_PENDING = "PENDING";
    public static final String FINE_PAID = "PAID";

    private final MemberRepository memberRepository;
    private final BorrowRecordRepository borrowRecordRepository;
    private final BookRepository bookRepository;
    private final BigDecimal finePerDay;

    public BorrowRecordService(
            BorrowRecordRepository borrowRecordRepository,
            MemberRepository memberRepository,
            BookRepository bookRepository,
            @Value("${app.fine.per-day:5}") BigDecimal finePerDay) {

        this.borrowRecordRepository = borrowRecordRepository;
        this.memberRepository = memberRepository;
        this.bookRepository = bookRepository;
        this.finePerDay = finePerDay;
    }

    // ---------------------------------------------------------------
    // BORROW A BOOK
    // ---------------------------------------------------------------

    // Librarian (ADMIN) borrows a book on behalf of any member
    @Transactional
    public BorrowRecord borrowBook(
            Long bookId,
            Long memberId,
            LocalDate dueDate) {

        if (dueDate == null || dueDate.isBefore(LocalDate.now())) {
            throw new BadRequestException("Due date cannot be in the past");
        }

        if (!memberRepository.existsById(memberId)) {
            throw new ResourceNotFoundException("Member not found with id " + memberId);
        }

        if (!bookRepository.existsById(bookId)) {
            throw new ResourceNotFoundException("Book not found with id " + bookId);
        }

        if (borrowRecordRepository.existsByBook_IdAndMember_IdAndStatus(
                bookId, memberId, STATUS_BORROWED)) {

            throw new BadRequestException(
                    "This member has already borrowed this book and has not returned it yet");
        }

        // Atomic: takes one copy only if a copy is available
        if (bookRepository.decrementAvailable(bookId) == 0) {
            throw new BadRequestException("Book is not available");
        }

        // Read both after clearAutomatically so entities are managed in this transaction
        Member member = memberRepository.findById(memberId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Member not found with id " + memberId));

        Book book = bookRepository.findById(bookId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Book not found with id " + bookId));

        BorrowRecord record = new BorrowRecord();
        record.setBook(book);
        record.setMember(member);
        record.setBorrowDate(LocalDate.now());
        record.setDueDate(dueDate);
        record.setStatus(STATUS_BORROWED);
        record.setFineAmount(BigDecimal.ZERO);

        return borrowRecordRepository.save(record);
    }

    // A logged-in member borrows a book for himself/herself
    @Transactional
    public BorrowRecord borrowBookForMember(
            String memberEmail,
            Long bookId,
            LocalDate dueDate) {

        Member member = memberRepository.findByEmailIgnoreCase(memberEmail)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "No member profile is linked to your account. "
                                        + "Please contact the librarian."));

        return borrowBook(bookId, member.getId(), dueDate);
    }

    // ---------------------------------------------------------------
    // RETURN A BOOK (fine is calculated here)
    // ---------------------------------------------------------------

    @Transactional
    public BorrowRecord returnBook(Long id, Member currentUser) {

        BorrowRecord record = borrowRecordRepository.findByIdForUpdate(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Borrow record not found with id " + id));

        checkAccess(record, currentUser);

        if (STATUS_RETURNED.equals(record.getStatus())) {
            throw new BadRequestException("Book is already returned");
        }

        LocalDate today = LocalDate.now();
        Long bookId = record.getBook().getId();

        record.setStatus(STATUS_RETURNED);
        record.setReturnDate(today);
        applyFine(record, today);

        borrowRecordRepository.saveAndFlush(record);

        // Atomic: puts one copy back
        bookRepository.incrementAvailable(bookId);

        // Read again, so the response shows the updated number of copies
        return borrowRecordRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Borrow record not found with id " + id));
    }

    private void applyFine(BorrowRecord record, LocalDate returnDate) {

        long daysLate = record.getDueDate() == null
                ? 0
                : ChronoUnit.DAYS.between(record.getDueDate(), returnDate);

        if (daysLate > 0) {
            record.setFineAmount(
                    finePerDay.multiply(BigDecimal.valueOf(daysLate)).setScale(2, RoundingMode.HALF_UP));
            record.setFinePaymentStatus(FINE_PENDING);
        } else {
            record.setFineAmount(BigDecimal.ZERO);
            record.setFinePaymentStatus(null);
        }
    }

    // ---------------------------------------------------------------
    // PAY FINE
    // ---------------------------------------------------------------

    @Transactional
    public BorrowRecord payFine(Long id, Member currentUser) {

        BorrowRecord record = borrowRecordRepository.findByIdForUpdate(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Borrow record not found with id " + id));

        checkAccess(record, currentUser);

        if (!STATUS_RETURNED.equals(record.getStatus())) {
            throw new BadRequestException("Return the book before paying the fine");
        }

        if (record.getFineAmount() == null || record.getFineAmount().signum() <= 0) {
            throw new BadRequestException("There is no fine to pay for this record");
        }

        if (FINE_PAID.equals(record.getFinePaymentStatus())) {
            throw new BadRequestException("Fine is already paid");
        }

        record.setFinePaymentStatus(FINE_PAID);

        return borrowRecordRepository.save(record);
    }

    // ---------------------------------------------------------------
    // READ
    // ---------------------------------------------------------------

    public List<BorrowRecord> getAllBorrowRecord() {
        return borrowRecordRepository.findAllByOrderByIdDesc();
    }

    public List<BorrowRecord> getMyBorrowRecords(String memberEmail) {
        return borrowRecordRepository.findByMember_EmailIgnoreCaseOrderByIdDesc(memberEmail);
    }

    // ---------------------------------------------------------------
    // A member may only touch his/her own records; ADMIN may touch all
    // ---------------------------------------------------------------

    private void checkAccess(BorrowRecord record, Member currentUser) {

        if (currentUser.getRole() == Role.ADMIN) {
            return;
        }

        boolean ownRecord = record.getMember() != null
                && record.getMember().getEmail() != null
                && record.getMember().getEmail().equalsIgnoreCase(currentUser.getEmail());

        if (!ownRecord) {
            throw new AccessDeniedException("You can only manage your own borrow records");
        }
    }
}
