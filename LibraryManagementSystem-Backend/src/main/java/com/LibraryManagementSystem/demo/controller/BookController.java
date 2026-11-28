package com.LibraryManagementSystem.demo.controller;

import com.LibraryManagementSystem.demo.model.Book;
import com.LibraryManagementSystem.demo.service.BookService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * Reading books (GET) is allowed for every logged-in user.
 * Adding / updating / deleting is ADMIN only (see SecurityConfig).
 */
@RestController
@RequestMapping("/books")
public class BookController {

    private final BookService bookService;

    public BookController(BookService bookService) {
        this.bookService = bookService;
    }

    @GetMapping
    public List<Book> getAllBooks() {
        return bookService.getAllBooks();
    }

    @PostMapping
    public ResponseEntity<Book> addBook(@Valid @RequestBody Book book) {
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(bookService.addBook(book));
    }

    @GetMapping("/{id}")
    public Book getBookById(@PathVariable Long id) {
        return bookService.getBookById(id);
    }

    @PutMapping("/{id}")
    public Book updateBook(@PathVariable Long id, @Valid @RequestBody Book book) {
        return bookService.updateBook(id, book);
    }

    @DeleteMapping("/{id}")
    public Map<String, String> deleteBook(@PathVariable Long id) {
        return Map.of("message", bookService.deleteBook(id));
    }

    // GET /books/search?type=title|author|category&query=java
    @GetMapping("/search")
    public List<Book> searchBooks(
            @RequestParam(defaultValue = "title") String type,
            @RequestParam(defaultValue = "") String query) {

        return bookService.searchBooks(type, query);
    }

    @GetMapping("/count")
    public Long countBooks() {
        return bookService.countBooks();
    }

    @GetMapping("/available/{id}")
    public boolean isBookAvailable(@PathVariable Long id) {
        return bookService.isBookAvailable(id);
    }
}