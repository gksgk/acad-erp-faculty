package com.academic.backend.controller;

import com.academic.backend.dto.FacultyResponse;
import com.academic.backend.service.FacultyService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.academic.backend.dto.UpdateFacultyRequest;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import com.academic.backend.service.FacultyPhotoService;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.multipart.MultipartFile;
import com.academic.backend.dto.PhotoResponse;
import org.springframework.core.io.Resource;
import org.springframework.http.CacheControl;
import org.springframework.http.ResponseEntity;

import java.util.List;

@RestController
@RequestMapping("/api/admin/faculty")
@RequiredArgsConstructor
public class AdminFacultyController {

    private final FacultyService facultyService;
    private final FacultyPhotoService facultyPhotoService;

    @GetMapping
    public List<FacultyResponse> getFaculty() {
        return facultyService.getFaculty();
    }

    @GetMapping("/{id}")
    public FacultyResponse getFacultyById(@PathVariable Long id) {
        return facultyService.getFacultyById(id);
    }

    @PutMapping("/{id}")
    public FacultyResponse updateFaculty(
            @PathVariable Long id,
            @Valid @RequestBody UpdateFacultyRequest request
    ) {
        return facultyService.updateFaculty(id, request);
    }

    @PutMapping(
            value = "/{id}/photo",
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    public FacultyResponse updatePhoto(
            @PathVariable Long id,
            @RequestPart("file") MultipartFile file
    ) {
        return facultyPhotoService.updatePhoto(id, file);
    }

    @GetMapping("/{id}/photo")
    public ResponseEntity<Resource> getPhoto(@PathVariable Long id) {
        PhotoResponse photo = facultyPhotoService.getPhoto(id);

        return ResponseEntity.ok()
                .contentType(photo.contentType())
                .cacheControl(CacheControl.noStore())
                .header("X-Content-Type-Options", "nosniff")
                .body(photo.resource());
    }
}