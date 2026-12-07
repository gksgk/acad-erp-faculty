package com.academic.backend.repository;

import com.academic.backend.entity.Employee;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface EmployeeRepository
        extends JpaRepository<Employee, Long> {

    List<Employee> findAllByOrderByFirstNameAscLastNameAsc();

    boolean existsByEmployeeIdIgnoreCaseAndIdNot(
            String employeeId,
            Long id
    );

    boolean existsByEmailIgnoreCaseAndIdNot(
            String email,
            Long id
    );
}