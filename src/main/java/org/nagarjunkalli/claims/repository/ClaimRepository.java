package org.nagarjunkalli.claims.repository;

import org.nagarjunkalli.claims.model.Claim;
import org.nagarjunkalli.claims.model.ClaimStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ClaimRepository extends JpaRepository<Claim, Long> {
    List<Claim> findByStatus(ClaimStatus status);
}

