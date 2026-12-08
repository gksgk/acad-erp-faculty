package com.academic.backend.service;

import com.academic.backend.dto.FacultyResponse;
import com.academic.backend.entity.AppUser;
import com.academic.backend.repository.AppUserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import com.academic.backend.dto.PhotoResponse;

@Service
@RequiredArgsConstructor
public class FacultyProfileService {

    private final AppUserRepository appUserRepository;
    private final FacultyService facultyService;
    private final FacultyPhotoService facultyPhotoService;

    @Transactional(readOnly = true)
    public FacultyResponse getProfile(String googleSubject) {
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

        return facultyService.getFacultyById(user.getEmployee().getId());
    }

    @Transactional(readOnly = true)
    public PhotoResponse getPhoto(String googleSubject) {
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

        return facultyPhotoService.getPhoto(user.getEmployee().getId());
    }
}