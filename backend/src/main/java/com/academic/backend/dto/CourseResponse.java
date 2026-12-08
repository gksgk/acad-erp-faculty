package com.academic.backend.dto;

public record CourseResponse(
        Long id,
        String courseCode,
        String name
) {
}