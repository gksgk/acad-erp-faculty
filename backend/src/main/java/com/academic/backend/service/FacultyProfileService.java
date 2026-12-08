package com.academic.backend.service;

import com.academic.backend.dto.CourseResponse;
import com.academic.backend.dto.FacultyResponse;
import com.academic.backend.dto.PhotoResponse;
import com.academic.backend.entity.AppUser;
import com.academic.backend.repository.AppUserRepository;
import com.academic.backend.repository.FacultyCourseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.Comparator;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class FacultyProfileService {

    private final AppUserRepository appUserRepository;
    private final FacultyService facultyService;
    private final FacultyPhotoService facultyPhotoService;
    private final FacultyCourseRepository facultyCourseRepository;

    public FacultyResponse getProfile(String googleSubject) {
        AppUser user = findLinkedUser(googleSubject);

        return facultyService.getFacultyById(user.getEmployee().getId());
    }

    public PhotoResponse getPhoto(String googleSubject) {
        AppUser user = findLinkedUser(googleSubject);

        return facultyPhotoService.getPhoto(user.getEmployee().getId());
    }

    public List<CourseResponse> getCourses(String googleSubject) {
        AppUser user = findLinkedUser(googleSubject);

        return facultyCourseRepository
                .findByEmployee_Id(user.getEmployee().getId())
                .stream()
                .map(assignment -> assignment.getCourse())
                .map(course -> new CourseResponse(
                        course.getId(),
                        course.getCourseCode(),
                        course.getName()
                ))
                .sorted(Comparator.comparing(CourseResponse::courseCode))
                .toList();
    }

    private AppUser findLinkedUser(String googleSubject) {
        AppUser user = appUserRepository.findByGoogleSubject(googleSubject)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.FORBIDDEN,
                        "No application account found."
                ));

        if (user.getEmployee() == null) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "No faculty profile is linked to this account."
            );
        }

        return user;
    }
}