package com.LibraryManagementSystem.demo.repository;

import com.LibraryManagementSystem.demo.model.Book;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface BookRepository extends JpaRepository<Book, Long> {

    List<Book> findByAuthorContainingIgnoreCase(String author);

    List<Book> findByTitleContainingIgnoreCase(String title);

    List<Book> findByCategoryContainingIgnoreCase(String category);

    boolean existsByIsbnIgnoreCase(String isbn);

    boolean existsByIsbnIgnoreCaseAndIdNot(String isbn, Long id);

    /**
     * Takes one copy in a single atomic UPDATE, so two students can never
     * borrow the last copy at the same time. Returns 0 if no copy is left.
     */
    @Modifying(flushAutomatically = true, clearAutomatically = true)
    @Query("update Book b set b.available = coalesce(b.available, b.quantity) - 1 "
            + "where b.id = :id and coalesce(b.available, b.quantity) > 0")
    int decrementAvailable(@Param("id") Long id);

    /** Puts one copy back (used when a book is returned). */
    @Modifying(flushAutomatically = true, clearAutomatically = true)
    @Query("update Book b set b.available = coalesce(b.available, b.quantity) + 1 where b.id = :id")
    int incrementAvailable(@Param("id") Long id);
}