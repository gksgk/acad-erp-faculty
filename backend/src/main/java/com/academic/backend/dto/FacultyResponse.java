package com.academic.backend.dto;

import java.util.List;

public record FacultyResponse(
        Long id,
        String employeeId,
        String firstName,
        String lastName,
        String email,
        String title,
        Long departmentId,
        String departmentName,
        String photographPath,
        List<Long> courseIds
) {
}