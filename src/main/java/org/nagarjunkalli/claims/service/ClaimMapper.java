package org.nagarjunkalli.claims.service;

import org.nagarjunkalli.claims.dto.ClaimRequest;
import org.nagarjunkalli.claims.dto.ClaimResponse;
import org.nagarjunkalli.claims.model.Claim;

public class ClaimMapper {

    public static Claim toEntity(ClaimRequest request) {
        Claim c = new Claim();
        c.setTitle(request.title());
        c.setDescription(request.description());
        c.setAmount(request.amount());
        return c;
    }

    public static void updateEntity(Claim entity, ClaimRequest request) {
        entity.setTitle(request.title());
        entity.setDescription(request.description());
        entity.setAmount(request.amount());
    }

    public static ClaimResponse toResponse(Claim entity) {
        return new ClaimResponse(
                entity.getId(),
                entity.getTitle(),
                entity.getDescription(),
                entity.getAmount(),
                entity.getStatus(),
                entity.getCreatedAt(),
                entity.getUpdatedAt()
        );
    }
}

