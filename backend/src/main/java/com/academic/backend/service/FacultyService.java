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

import com.academic.backend.dto.UpdateFacultyRequest;
import com.academic.backend.entity.Course;
import com.academic.backend.entity.Department;
import com.academic.backend.entity.FacultyCourse;
import com.academic.backend.repository.CourseRepository;
import com.academic.backend.repository.DepartmentRepository;

import java.util.HashSet;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class FacultyService {

    private final EmployeeRepository employeeRepository;
    private final FacultyCourseRepository facultyCourseRepository;
    private final DepartmentRepository departmentRepository;
    private final CourseRepository courseRepository;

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

    @Transactional
    public FacultyResponse updateFaculty(
            Long id,
            UpdateFacultyRequest request
    ) {
        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Faculty member not found."
                ));

        String employeeId = request.employeeId().trim();
        String email = request.email().trim();

        if (employeeRepository.existsByEmployeeIdIgnoreCaseAndIdNot(
                employeeId, id
        )) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "This employee ID is already assigned to another faculty member."
            );
        }

        if (employeeRepository.existsByEmailIgnoreCaseAndIdNot(email, id)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "This email is already assigned to another faculty member."
            );
        }

        Department department = departmentRepository
                .findById(request.departmentId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "The selected department does not exist."
                ));

        if (new HashSet<>(request.courseIds()).size()
                != request.courseIds().size()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "The same course cannot be assigned more than once."
            );
        }

        List<Course> courses = courseRepository.findAllById(
                request.courseIds()
        );

        if (courses.size() != request.courseIds().size()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "One or more selected courses do not exist."
            );
        }

        facultyCourseRepository.deleteByEmployee_Id(id);
        facultyCourseRepository.flush();

        employee.setEmployeeId(employeeId);
        employee.setFirstName(request.firstName().trim());
        employee.setLastName(request.lastName().trim());
        employee.setEmail(email);
        employee.setTitle(request.title().trim());
        employee.setDepartment(department);

        employeeRepository.save(employee);

        List<FacultyCourse> assignments = courses.stream()
                .map(course -> new FacultyCourse(employee, course))
                .toList();

        facultyCourseRepository.saveAll(assignments);
        facultyCourseRepository.flush();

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