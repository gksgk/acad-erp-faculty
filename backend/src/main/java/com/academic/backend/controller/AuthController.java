package com.academic.backend.controller;

import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @GetMapping("/me")
    public LoginResponse currentUser(
            @AuthenticationPrincipal OidcUser user
    ) {
        return new LoginResponse(
                user.getFullName(),
                user.getEmail(),
                Boolean.TRUE.equals(user.getEmailVerified())
        );
    }

    public record LoginResponse(
            String name,
            String email,
            boolean emailVerified
    ) {
    }
}