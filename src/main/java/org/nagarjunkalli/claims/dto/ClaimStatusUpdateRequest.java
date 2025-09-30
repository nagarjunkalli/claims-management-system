package org.nagarjunkalli.claims.dto;

import jakarta.validation.constraints.NotNull;
import org.nagarjunkalli.claims.model.ClaimStatus;

public record ClaimStatusUpdateRequest(@NotNull ClaimStatus status) {}

