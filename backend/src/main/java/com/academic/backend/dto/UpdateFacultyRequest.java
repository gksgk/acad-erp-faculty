package com.academic.backend.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

import java.util.List;

public record UpdateFacultyRequest(
        @NotBlank(message = "Employee ID is required.")
        @Size(max = 30, message = "Employee ID cannot exceed 30 characters.")
        String employeeId,

        @NotBlank(message = "First name is required.")
        @Size(max = 100, message = "First name cannot exceed 100 characters.")
        String firstName,

        @NotBlank(message = "Last name is required.")
        @Size(max = 100, message = "Last name cannot exceed 100 characters.")
        String lastName,

        @NotBlank(message = "Email is required.")
        @Email(message = "Enter a valid email address.")
        @Size(max = 254, message = "Email cannot exceed 254 characters.")
        String email,

        @NotBlank(message = "Title is required.")
        @Size(max = 100, message = "Title cannot exceed 100 characters.")
        String title,

        @NotNull(message = "Department is required.")
        @Positive(message = "Department ID must be positive.")
        Long departmentId,

        @NotNull(message = "Course IDs are required.")
        List<
                @NotNull(message = "Course ID cannot be null.")
                @Positive(message = "Course ID must be positive.")
                        Long
                > courseIds
) {
}