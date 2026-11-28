package com.LibraryManagementSystem.demo.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record RegisterRequest(

        @NotBlank(message = "Name is required")
        @Size(max = 100, message = "Name must be at most 100 characters")
        String name,

        @NotBlank(message = "Roll number is required")
        @Size(max = 50, message = "Roll number must be at most 50 characters")
        String rollNo,

        @NotBlank(message = "Branch is required")
        @Size(max = 100, message = "Branch must be at most 100 characters")
        String branch,

        @NotBlank(message = "Phone number is required")
        @Pattern(regexp = "\\d{10}", message = "Phone number must contain exactly 10 digits")
        String phone,

        @NotBlank(message = "Email is required")
        @Email(message = "Please enter a valid email")
        String email,

        @NotBlank(message = "Password is required")
        @Size(min = 8, max = 72, message = "Password must be 8 to 72 characters")
        String password

) {}