package org.nagarjunkalli.claims.service;

import org.junit.jupiter.api.Test;
import org.nagarjunkalli.claims.dto.ClaimRequest;
import org.nagarjunkalli.claims.dto.ClaimResponse;
import org.nagarjunkalli.claims.dto.ClaimStatusUpdateRequest;
import org.nagarjunkalli.claims.model.ClaimStatus;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest
@Transactional
class ClaimServiceTest {

    @Autowired
    private ClaimService claimService;

    @Test
    void createClaim_success() {
        ClaimRequest req = new ClaimRequest("Laptop Damage", "Screen cracked", BigDecimal.valueOf(350.75));
        ClaimResponse resp = claimService.create(req);
        assertThat(resp.id()).isNotNull();
        assertThat(resp.status()).isEqualTo(ClaimStatus.SUBMITTED);
        assertThat(resp.title()).isEqualTo("Laptop Damage");
    }

    @Test
    void updateStatus_success() {
        ClaimRequest req = new ClaimRequest("Phone", "Broken camera", BigDecimal.valueOf(200));
        ClaimResponse created = claimService.create(req);
        ClaimResponse updated = claimService.updateStatus(created.id(), new ClaimStatusUpdateRequest(ClaimStatus.IN_REVIEW));
        assertThat(updated.status()).isEqualTo(ClaimStatus.IN_REVIEW);
    }
}

