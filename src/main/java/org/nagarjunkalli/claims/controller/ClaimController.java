package org.nagarjunkalli.claims.controller;

import jakarta.validation.Valid;
import org.nagarjunkalli.claims.dto.ClaimRequest;
import org.nagarjunkalli.claims.dto.ClaimResponse;
import org.nagarjunkalli.claims.dto.ClaimStatusUpdateRequest;
import org.nagarjunkalli.claims.model.ClaimStatus;
import org.nagarjunkalli.claims.service.ClaimService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/claims")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"})
public class ClaimController {

    private final ClaimService claimService;

    public ClaimController(ClaimService claimService) {
        this.claimService = claimService;
    }

    @PostMapping
    public ResponseEntity<ClaimResponse> create(@Valid @RequestBody ClaimRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(claimService.create(request));
    }

    @GetMapping("/{id}")
    public ClaimResponse get(@PathVariable Long id) {
        return claimService.get(id);
    }

    @GetMapping
    public List<ClaimResponse> list(@RequestParam(value = "status", required = false) ClaimStatus status) {
        return claimService.list(status);
    }

    @PutMapping("/{id}")
    public ClaimResponse update(@PathVariable Long id, @Valid @RequestBody ClaimRequest request) {
        return claimService.update(id, request);
    }

    @PatchMapping("/{id}/status")
    public ClaimResponse updateStatus(@PathVariable Long id, @Valid @RequestBody ClaimStatusUpdateRequest request) {
        return claimService.updateStatus(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        claimService.delete(id);
    }
}
