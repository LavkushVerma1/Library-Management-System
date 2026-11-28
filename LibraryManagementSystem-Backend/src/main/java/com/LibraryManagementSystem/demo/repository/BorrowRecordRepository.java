package com.LibraryManagementSystem.demo.repository;

import com.LibraryManagementSystem.demo.model.BorrowRecord;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface BorrowRecordRepository extends JpaRepository<BorrowRecord, Long> {

    // Newest first, book and member loaded together (no extra queries per row)
    @EntityGraph(attributePaths = {"book", "member"})
    List<BorrowRecord> findAllByOrderByIdDesc();

    @EntityGraph(attributePaths = {"book", "member"})
    List<BorrowRecord> findByMember_EmailIgnoreCaseOrderByIdDesc(String email);

    boolean existsByBook_Id(Long bookId);

    boolean existsByMember_Id(Long memberId);

    boolean existsByBook_IdAndMember_IdAndStatus(Long bookId, Long memberId, String status);

    /** Row lock, so the same record cannot be returned / paid twice at the same moment. */
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select r from BorrowRecord r where r.id = :id")
    Optional<BorrowRecord> findByIdForUpdate(@Param("id") Long id);
}