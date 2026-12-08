package com.academic.backend.controller;

import com.academic.backend.dto.FacultyResponse;
import com.academic.backend.service.FacultyProfileService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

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
}