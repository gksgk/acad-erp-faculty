package com.academic.backend.dto;

import org.springframework.core.io.Resource;
import org.springframework.http.MediaType;

public record PhotoResponse(
        Resource resource,
        MediaType contentType
) {
}