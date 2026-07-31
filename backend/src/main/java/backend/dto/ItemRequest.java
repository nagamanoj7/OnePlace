package com.oneplace.backend.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;
import java.time.LocalDate;

public record ItemRequest(
        @NotBlank(message = "Title is required")
        @Size(max = 120, message = "Title cannot exceed 120 characters")
        String title,

        @NotBlank(message = "Category is required")
        String category,

        @NotBlank(message = "Module is required")
        String module,

        @DecimalMin(value = "0.0", message = "Amount cannot be negative")
        BigDecimal amount,

        LocalDate dueDate,

        @NotBlank(message = "Status is required")
        String status,

        @Size(max = 1000, message = "Description cannot exceed 1000 characters")
        String description
) {
}
