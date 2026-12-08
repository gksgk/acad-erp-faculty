package com.academic.backend.controller;

import com.academic.backend.dto.CourseResponse;
import com.academic.backend.dto.DepartmentResponse;
import com.academic.backend.service.CourseService;
import com.academic.backend.service.DepartmentService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminOptionsController {

    private final DepartmentService departmentService;
    private final CourseService courseService;

    @GetMapping("/departments")
    public List<DepartmentResponse> getDepartments() {
        return departmentService.getDepartments();
    }

    @GetMapping("/courses")
    public List<CourseResponse> getCourses() {
        return courseService.getCourses();
    }
}