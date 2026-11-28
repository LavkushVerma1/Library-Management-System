package com.LibraryManagementSystem.demo.service;

import com.LibraryManagementSystem.demo.exception.BadRequestException;
import com.LibraryManagementSystem.demo.exception.DuplicateResourceException;
import com.LibraryManagementSystem.demo.exception.ResourceNotFoundException;
import com.LibraryManagementSystem.demo.model.Book;
import com.LibraryManagementSystem.demo.repository.BookRepository;
import com.LibraryManagementSystem.demo.repository.BorrowRecordRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class BookService {

    private final BookRepository bookRepository;
    private final BorrowRecordRepository borrowRecordRepository;

    public BookService(
            BookRepository bookRepository,
            BorrowRecordRepository borrowRecordRepository) {

        this.bookRepository = bookRepository;
        this.borrowRecordRepository = borrowRecordRepository;
    }

    @Transactional
    public Book addBook(Book book) {

        book.setId(null);          // a new book must never overwrite an existing one
        trimFields(book);

        if (bookRepository.existsByIsbnIgnoreCase(book.getIsbn())) {
            throw new DuplicateResourceException(
                    "A book with ISBN " + book.getIsbn() + " already exists");
        }

        book.setAvailable(book.getQuantity());

        return bookRepository.save(book);
    }

    public List<Book> getAllBooks() {
        return bookRepository.findAll();
    }

    public Book getBookById(Long id) {
        return findBook(id);
    }

    @Transactional
    public String deleteBook(Long id) {

        Book book = findBook(id);

        if (borrowRecordRepository.existsByBook_Id(id)) {
            throw new BadRequestException(
                    "This book has borrow records and cannot be deleted");
        }

        bookRepository.delete(book);

        return "Book deleted successfully";
    }

    @Transactional
    public Book updateBook(Long id, Book book) {

        Book existingBook = findBook(id);

        trimFields(book);

        if (bookRepository.existsByIsbnIgnoreCaseAndIdNot(book.getIsbn(), id)) {
            throw new DuplicateResourceException(
                    "Another book with ISBN " + book.getIsbn() + " already exists");
        }

        int oldQuantity = existingBook.getQuantity();
        int oldAvailable = existingBook.getAvailable() == null
                ? oldQuantity
                : existingBook.getAvailable();

        int borrowedBooks = oldQuantity - oldAvailable;
        int newQuantity = book.getQuantity();

        if (newQuantity < borrowedBooks) {
            throw new BadRequestException(
                    "Quantity cannot be less than the " + borrowedBooks
                            + " copies that are currently borrowed");
        }

        existingBook.setTitle(book.getTitle());
        existingBook.setAuthor(book.getAuthor());
        existingBook.setIsbn(book.getIsbn());
        existingBook.setCategory(book.getCategory());
        existingBook.setQuantity(newQuantity);
        existingBook.setAvailable(newQuantity - borrowedBooks);

        return bookRepository.save(existingBook);
    }

    // type = title | author | category
    public List<Book> searchBooks(String type, String query) {

        String text = query == null ? "" : query.trim();

        if (text.isEmpty()) {
            return bookRepository.findAll();
        }

        return switch (type == null ? "" : type.trim().toLowerCase()) {
            case "title" -> bookRepository.findByTitleContainingIgnoreCase(text);
            case "author" -> bookRepository.findByAuthorContainingIgnoreCase(text);
            case "category" -> bookRepository.findByCategoryContainingIgnoreCase(text);
            default -> throw new BadRequestException(
                    "Search type must be title, author or category");
        };
    }

    public Long countBooks() {
        return bookRepository.count();
    }

    public boolean isBookAvailable(Long id) {

        Book book = findBook(id);

        return book.getAvailable() != null && book.getAvailable() > 0;
    }

    private Book findBook(Long id) {
        return bookRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Book not found with id " + id));
    }

    private void trimFields(Book book) {
        book.setTitle(book.getTitle().trim());
        book.setAuthor(book.getAuthor().trim());
        book.setIsbn(book.getIsbn().trim());
        book.setCategory(book.getCategory().trim());
    }
}