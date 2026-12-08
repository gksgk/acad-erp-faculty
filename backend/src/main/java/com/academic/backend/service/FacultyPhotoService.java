package com.academic.backend.service;

import com.academic.backend.dto.FacultyResponse;
import com.academic.backend.entity.Employee;
import com.academic.backend.repository.EmployeeRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.support.TransactionSynchronization;
import org.springframework.transaction.support.TransactionSynchronizationManager;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;
import com.academic.backend.dto.PhotoResponse;
import org.springframework.core.io.Resource;
import org.springframework.http.MediaType;

import java.io.IOException;

@Service
@RequiredArgsConstructor
@Slf4j
public class FacultyPhotoService {

    private final EmployeeRepository employeeRepository;
    private final PhotoStorageService photoStorageService;
    private final FacultyService facultyService;

    @Transactional
    public FacultyResponse updatePhoto(Long id, MultipartFile file) {
        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Faculty member not found."
                ));

        String previousFilename = employee.getPhotographPath();
        String newFilename = photoStorageService.store(file);

        TransactionSynchronizationManager.registerSynchronization(
                new TransactionSynchronization() {
                    @Override
                    public void afterCompletion(int status) {
                        if (status == STATUS_COMMITTED) {
                            deleteQuietly(previousFilename);
                        } else if (status == STATUS_ROLLED_BACK) {
                            deleteQuietly(newFilename);
                        }
                    }
                }
        );

        employee.setPhotographPath(newFilename);
        employeeRepository.saveAndFlush(employee);

        return facultyService.getFacultyById(id);
    }

    @Transactional(readOnly = true)
    public PhotoResponse getPhoto(Long id) {
        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Faculty member not found."
                ));

        String filename = employee.getPhotographPath();
        Resource resource = photoStorageService.load(filename);

        MediaType contentType = filename.endsWith(".png")
                ? MediaType.IMAGE_PNG
                : MediaType.IMAGE_JPEG;

        return new PhotoResponse(resource, contentType);
    }

    private void deleteQuietly(String filename) {
        try {
            photoStorageService.delete(filename);
        } catch (IOException | IllegalArgumentException exception) {
            log.warn(
                    "Could not clean up photograph file: {}",
                    filename,
                    exception
            );
        }
    }
}