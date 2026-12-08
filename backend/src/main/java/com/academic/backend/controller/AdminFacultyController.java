package com.academic.backend.controller;

import com.academic.backend.dto.FacultyResponse;
import com.academic.backend.service.FacultyService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.academic.backend.dto.UpdateFacultyRequest;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;

import java.util.List;

@RestController
@RequestMapping("/api/admin/faculty")
@RequiredArgsConstructor
public class AdminFacultyController {

    private final FacultyService facultyService;

    @GetMapping
    public List<FacultyResponse> getFaculty() {
        return facultyService.getFaculty();
    }

    @GetMapping("/{id}")
    public FacultyResponse getFacultyById(@PathVariable Long id) {
        return facultyService.getFacultyById(id);
    }

    @PutMapping("/{id}")
    public FacultyResponse updateFaculty(
            @PathVariable Long id,
            @Valid @RequestBody UpdateFacultyRequest request
    ) {
        return facultyService.updateFaculty(id, request);
    }
}