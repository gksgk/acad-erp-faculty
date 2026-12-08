package com.academic.backend.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.core.io.Resource;

import java.nio.file.LinkOption;

import javax.imageio.ImageIO;
import javax.imageio.ImageReader;
import javax.imageio.stream.ImageInputStream;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardOpenOption;
import java.util.Iterator;
import java.util.Locale;
import java.util.UUID;

@Service
public class PhotoStorageService {

    private static final long MAX_FILE_SIZE = 2L * 1024 * 1024;

    private final Path uploadDirectory;

    public PhotoStorageService(
            @Value("${app.upload.directory}") String uploadDirectory
    ) {
        this.uploadDirectory = Path.of(uploadDirectory)
                .toAbsolutePath()
                .normalize();
    }

    public String store(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw badRequest("Please select a photograph.");
        }

        if (file.getSize() > MAX_FILE_SIZE) {
            throw badRequest("Photograph must not exceed 2 MB.");
        }

        try {
            byte[] bytes = file.getBytes();
            String extension = validateImage(bytes);

            Files.createDirectories(uploadDirectory);

            String filename = UUID.randomUUID() + "." + extension;
            Path destination = uploadDirectory.resolve(filename);

            Files.write(
                    destination,
                    bytes,
                    StandardOpenOption.CREATE_NEW,
                    StandardOpenOption.WRITE
            );

            return filename;
        } catch (IOException exception) {
            throw new ResponseStatusException(
                    HttpStatus.INTERNAL_SERVER_ERROR,
                    "The photograph could not be stored.",
                    exception
            );
        }
    }

    public void delete(String filename) throws IOException {
        if (filename == null || filename.isBlank()) {
            return;
        }

        if (!filename.matches(
                "[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\\.(jpg|png)"
        )) {
            throw new IllegalArgumentException(
                    "Invalid stored photograph filename."
            );
        }

        Path file = uploadDirectory.resolve(filename).normalize();

        if (!file.getParent().equals(uploadDirectory)) {
            throw new IllegalArgumentException(
                    "Invalid photograph location."
            );
        }

        Files.deleteIfExists(file);
    }

    public Resource load(String filename) {
        if (filename == null || !filename.matches(
                "[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\\.(jpg|png)"
        )) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Photograph not found."
            );
        }

        Path file = uploadDirectory.resolve(filename).normalize();

        if (!file.getParent().equals(uploadDirectory)
                || !Files.isRegularFile(file, LinkOption.NOFOLLOW_LINKS)) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Photograph not found."
            );
        }

        try {
            return new ByteArrayResource(Files.readAllBytes(file));
        } catch (IOException exception) {
            throw new ResponseStatusException(
                    HttpStatus.INTERNAL_SERVER_ERROR,
                    "The photograph could not be read.",
                    exception
            );
        }
    }

    private String validateImage(byte[] bytes) throws IOException {
        try (ImageInputStream input = ImageIO.createImageInputStream(
                new ByteArrayInputStream(bytes)
        )) {
            if (input == null) {
                throw badRequest("Please upload a valid JPG or PNG image.");
            }

            Iterator<ImageReader> readers = ImageIO.getImageReaders(input);

            if (!readers.hasNext()) {
                throw badRequest("Please upload a valid JPG or PNG image.");
            }

            ImageReader reader = readers.next();

            try {
                reader.setInput(input);

                String format = reader.getFormatName()
                        .toLowerCase(Locale.ROOT);

                if (!format.equals("jpeg") && !format.equals("png")) {
                    throw badRequest("Only JPG and PNG images are allowed.");
                }

                long pixels = (long) reader.getWidth(0) * reader.getHeight(0);

                if (pixels > 20_000_000L) {
                    throw badRequest(
                            "Photograph dimensions are too large. Please resize it."
                    );
                }

                try {
                    reader.read(0);
                } catch (IOException exception) {
                    throw badRequest("The image is damaged or invalid.");
                }

                return format.equals("jpeg") ? "jpg" : "png";
            } finally {
                reader.dispose();
            }
        }
    }

    private ResponseStatusException badRequest(String message) {
        return new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                message
        );
    }
}