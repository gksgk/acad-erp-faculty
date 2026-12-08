package com.academic.backend.service;

import com.academic.backend.dto.CourseResponse;
import com.academic.backend.repository.CourseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CourseService {

    private final CourseRepository courseRepository;

    @Transactional(readOnly = true)
    public List<CourseResponse> getCourses() {
        return courseRepository.findAllByOrderByCourseCodeAsc()
                .stream()
                .map(course -> new CourseResponse(
                        course.getId(),
                        course.getCourseCode(),
                        course.getName()
                ))
                .toList();
    }
}