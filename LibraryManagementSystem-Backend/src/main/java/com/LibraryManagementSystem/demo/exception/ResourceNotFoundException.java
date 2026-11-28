package com.LibraryManagementSystem.demo.exception;

/** Thrown when a requested record (book, member, borrow record...) does not exist. -> HTTP 404 */
public class ResourceNotFoundException extends RuntimeException {

    public ResourceNotFoundException(String message) {
        super(message);
    }
}