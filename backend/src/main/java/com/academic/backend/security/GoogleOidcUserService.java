package com.academic.backend.security;

import com.academic.backend.entity.AppUser;
import com.academic.backend.entity.Role;
import com.academic.backend.repository.AppUserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.oauth2.client.oidc.userinfo.OidcUserRequest;
import org.springframework.security.oauth2.client.oidc.userinfo.OidcUserService;
import org.springframework.security.oauth2.core.OAuth2AuthenticationException;
import org.springframework.security.oauth2.core.OAuth2Error;
import org.springframework.security.oauth2.core.oidc.user.DefaultOidcUser;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashSet;
import java.util.Set;

@Service
@RequiredArgsConstructor
public class GoogleOidcUserService extends OidcUserService {

    private final AppUserRepository appUserRepository;

    @Override
    @Transactional
    public OidcUser loadUser(OidcUserRequest userRequest)
            throws OAuth2AuthenticationException {

        if (!"google".equals(
                userRequest.getClientRegistration().getRegistrationId())) {
            throw accessDenied();
        }

        OidcUser googleUser = super.loadUser(userRequest);

        String email = googleUser.getEmail();
        String subject = googleUser.getSubject();

        if (email == null || email.isBlank()
                || subject == null || subject.isBlank()
                || !Boolean.TRUE.equals(googleUser.getEmailVerified())) {
            throw accessDenied();
        }

        AppUser appUser = appUserRepository
                .findByLoginEmailIgnoreCase(email)
                .orElseThrow(this::accessDenied);

        if (appUser.getRole() == null) {
            throw accessDenied();
        }

        if (appUser.getRole() == Role.FACULTY
                && appUser.getEmployee() == null) {
            throw accessDenied();
        }

        String linkedSubject = appUser.getGoogleSubject();

        if (linkedSubject == null) {
            appUser.setGoogleSubject(subject);
            appUserRepository.save(appUser);
        } else if (!linkedSubject.equals(subject)) {
            throw accessDenied();
        }

        Set<GrantedAuthority> authorities =
                new HashSet<>(googleUser.getAuthorities());

        authorities.add(
                new SimpleGrantedAuthority(
                        "ROLE_" + appUser.getRole().name()
                )
        );

        return new DefaultOidcUser(
                authorities,
                googleUser.getIdToken(),
                googleUser.getUserInfo()
        );
    }

    private OAuth2AuthenticationException accessDenied() {
        OAuth2Error error = new OAuth2Error(
                "access_denied",
                "This Google account is not authorised for Academic ERP.",
                null
        );

        return new OAuth2AuthenticationException(error);
    }
}