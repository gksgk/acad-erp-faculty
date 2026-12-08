package com.academic.backend.service;

import com.academic.backend.dto.FacultyResponse;
import com.academic.backend.entity.Employee;
import com.academic.backend.repository.EmployeeRepository;
import com.academic.backend.repository.FacultyCourseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class FacultyService {

    private final EmployeeRepository employeeRepository;
    private final FacultyCourseRepository facultyCourseRepository;

    public List<FacultyResponse> getFaculty() {
        return employeeRepository.findAllByOrderByFirstNameAscLastNameAsc()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    public FacultyResponse getFacultyById(Long id) {
        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Faculty member not found."
                ));

        return toResponse(employee);
    }

    private FacultyResponse toResponse(Employee employee) {
        List<Long> courseIds = facultyCourseRepository
                .findByEmployee_Id(employee.getId())
                .stream()
                .map(assignment -> assignment.getCourse().getId())
                .sorted()
                .toList();

        return new FacultyResponse(
                employee.getId(),
                employee.getEmployeeId(),
                employee.getFirstName(),
                employee.getLastName(),
                employee.getEmail(),
                employee.getTitle(),
                employee.getDepartment().getId(),
                employee.getDepartment().getName(),
                employee.getPhotographPath(),
                courseIds
        );
    }
}