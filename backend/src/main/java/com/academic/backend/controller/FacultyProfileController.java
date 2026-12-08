package com.academic.backend.controller;

import com.academic.backend.dto.FacultyResponse;
import com.academic.backend.service.FacultyProfileService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.academic.backend.dto.PhotoResponse;
import org.springframework.core.io.Resource;
import org.springframework.http.CacheControl;
import org.springframework.http.ResponseEntity;
import com.academic.backend.dto.CourseResponse;
import java.util.List;

@RestController
@RequestMapping("/api/faculty")
@RequiredArgsConstructor
public class FacultyProfileController {

    private final FacultyProfileService facultyProfileService;

    @GetMapping("/me")
    public FacultyResponse getProfile(
            @AuthenticationPrincipal OidcUser user
    ) {
        return facultyProfileService.getProfile(user.getSubject());
    }

    @GetMapping("/me/photo")
    public ResponseEntity<Resource> getPhoto(
            @AuthenticationPrincipal OidcUser user
    ) {
        PhotoResponse photo = facultyProfileService.getPhoto(
                user.getSubject()
        );

        return ResponseEntity.ok()
                .contentType(photo.contentType())
                .cacheControl(CacheControl.noStore())
                .header("X-Content-Type-Options", "nosniff")
                .body(photo.resource());
    }

    @GetMapping("/me/courses")
    public List<CourseResponse> getCourses(
            @AuthenticationPrincipal OidcUser user
    ) {
        return facultyProfileService.getCourses(user.getSubject());
    }
}