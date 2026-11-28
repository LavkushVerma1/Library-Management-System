package com.LibraryManagementSystem.demo.controller;

import com.LibraryManagementSystem.demo.exception.BadRequestException;
import com.LibraryManagementSystem.demo.model.BorrowRecord;
import com.LibraryManagementSystem.demo.model.Member;
import com.LibraryManagementSystem.demo.model.Role;
import com.LibraryManagementSystem.demo.service.BorrowRecordService;

import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/borrow")
public class BorrowRecordController {

    private final BorrowRecordService borrowRecordService;

    public BorrowRecordController(BorrowRecordService borrowRecordService) {
        this.borrowRecordService = borrowRecordService;
    }

    // ADMIN: sends memberId.  MEMBER: borrows for himself/herself (no memberId).
    @PostMapping
    public ResponseEntity<BorrowRecord> borrowBook(
            @RequestParam Long bookId,
            @RequestParam(required = false) Long memberId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate dueDate,
            @AuthenticationPrincipal Member currentUser) {

        BorrowRecord record;

        if (currentUser.getRole() == Role.ADMIN) {

            if (memberId == null) {
                throw new BadRequestException("Please select a member");
            }

            record = borrowRecordService.borrowBook(bookId, memberId, dueDate);

        } else {
            record = borrowRecordService.borrowBookForMember(
                    currentUser.getEmail(), bookId, dueDate);
        }

        return ResponseEntity.status(HttpStatus.CREATED).body(record);
    }

    @PutMapping("/{id}/return")
    public BorrowRecord returnBook(
            @PathVariable Long id,
            @AuthenticationPrincipal Member currentUser) {

        return borrowRecordService.returnBook(id, currentUser);
    }

    @PutMapping("/{id}/pay-fine")
    public BorrowRecord payFine(
            @PathVariable Long id,
            @AuthenticationPrincipal Member currentUser) {

        return borrowRecordService.payFine(id, currentUser);
    }

    // ADMIN only (see SecurityConfig)
    @GetMapping
    public List<BorrowRecord> getAllBorrowRecord() {
        return borrowRecordService.getAllBorrowRecord();
    }

    // Records of the logged-in member
    @GetMapping("/my")
    public List<BorrowRecord> getMyBorrowRecords(
            @AuthenticationPrincipal Member currentUser) {

        return borrowRecordService.getMyBorrowRecords(currentUser.getEmail());
    }
}
