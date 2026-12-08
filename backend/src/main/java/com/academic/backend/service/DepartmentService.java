package com.academic.backend.service;

import com.academic.backend.dto.DepartmentResponse;
import com.academic.backend.repository.DepartmentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class DepartmentService {

    private final DepartmentRepository departmentRepository;

    @Transactional(readOnly = true)
    public List<DepartmentResponse> getDepartments() {
        return departmentRepository.findAllByOrderByNameAsc()
                .stream()
                .map(department -> new DepartmentResponse(
                        department.getId(),
                        department.getName()
                ))
                .toList();
    }
}