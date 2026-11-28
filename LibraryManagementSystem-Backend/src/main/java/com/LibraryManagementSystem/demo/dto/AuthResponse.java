package com.LibraryManagementSystem.demo.dto;

public record AuthResponse(
        String token,
        String tokenType,
        String email,
        String role,
        String name
) {}