package com.LibraryManagementSystem.demo.exception;

/** Thrown when the request is valid JSON but breaks a business rule. -> HTTP 400 */
public class BadRequestException extends RuntimeException {

    public BadRequestException(String message) {
        super(message);
    }
}