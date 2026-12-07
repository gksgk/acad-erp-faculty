package com.academic.backend.repository;

import com.academic.backend.entity.FacultyCourse;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface FacultyCourseRepository
        extends JpaRepository<FacultyCourse, Long> {

    @EntityGraph(attributePaths = "course")
    List<FacultyCourse> findByEmployee_Id(Long employeeId);

    void deleteByEmployee_Id(Long employeeId);
}
