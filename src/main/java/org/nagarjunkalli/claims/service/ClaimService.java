package org.nagarjunkalli.claims.service;

import org.nagarjunkalli.claims.dto.ClaimRequest;
import org.nagarjunkalli.claims.dto.ClaimResponse;
import org.nagarjunkalli.claims.dto.ClaimStatusUpdateRequest;
import org.nagarjunkalli.claims.exception.ResourceNotFoundException;
import org.nagarjunkalli.claims.model.Claim;
import org.nagarjunkalli.claims.model.ClaimStatus;
import org.nagarjunkalli.claims.repository.ClaimRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class ClaimService {

    private final ClaimRepository claimRepository;

    public ClaimService(ClaimRepository claimRepository) {
        this.claimRepository = claimRepository;
    }

    public ClaimResponse create(ClaimRequest request) {
        Claim entity = ClaimMapper.toEntity(request);
        Claim saved = claimRepository.save(entity);
        return ClaimMapper.toResponse(saved);
    }

    @Transactional(readOnly = true)
    public ClaimResponse get(Long id) {
        return ClaimMapper.toResponse(findEntity(id));
    }

    @Transactional(readOnly = true)
    public List<ClaimResponse> list(ClaimStatus status) {
        List<Claim> claims = status == null ? claimRepository.findAll() : claimRepository.findByStatus(status);
        return claims.stream().map(ClaimMapper::toResponse).toList();
    }

    public ClaimResponse update(Long id, ClaimRequest request) {
        Claim entity = findEntity(id);
        ClaimMapper.updateEntity(entity, request);
        return ClaimMapper.toResponse(entity);
    }

    public ClaimResponse updateStatus(Long id, ClaimStatusUpdateRequest request) {
        Claim entity = findEntity(id);
        entity.setStatus(request.status());
        return ClaimMapper.toResponse(entity);
    }

    public void delete(Long id) {
        Claim entity = findEntity(id);
        claimRepository.delete(entity);
    }

    private Claim findEntity(Long id) {
        return claimRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Claim not found id=" + id));
    }
}
