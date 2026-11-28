package com.LibraryManagementSystem.demo.exception;

/** Thrown when a unique value (email, ISBN, roll number...) already exists. -> HTTP 409 */
public class DuplicateResourceException extends RuntimeException {

    public DuplicateResourceException(String message) {
        super(message);
    }
}