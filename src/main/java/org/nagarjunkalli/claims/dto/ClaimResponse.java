package org.nagarjunkalli.claims.dto;

import org.nagarjunkalli.claims.model.ClaimStatus;

import java.math.BigDecimal;
import java.time.Instant;

public record ClaimResponse(
        Long id,
        String title,
        String description,
        BigDecimal amount,
        ClaimStatus status,
        Instant createdAt,
        Instant updatedAt
) {}

