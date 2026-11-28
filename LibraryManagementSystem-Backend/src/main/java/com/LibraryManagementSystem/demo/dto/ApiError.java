package com.LibraryManagementSystem.demo.dto;

import java.time.LocalDateTime;
import java.util.Map;

/**
 * Standard error body returned by every failing API call.
 * The React app reads the "message" field; "errors" holds field-wise validation messages.
 */
public record ApiError(
        LocalDateTime timestamp,
        int status,
        String message,
        Map<String, String> errors
) {

    public static ApiError of(int status, String message) {
        return new ApiError(LocalDateTime.now(), status, message, Map.of());
    }

    public static ApiError of(int status, String message, Map<String, String> errors) {
        return new ApiError(LocalDateTime.now(), status, message, errors);
    }
}