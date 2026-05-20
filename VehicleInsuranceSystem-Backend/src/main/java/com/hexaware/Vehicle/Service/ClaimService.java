package com.hexaware.Vehicle.Service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.hexaware.Vehicle.Entity.Claim;
import com.hexaware.Vehicle.Entity.Policy;
import com.hexaware.Vehicle.Entity.User;
import com.hexaware.Vehicle.Enum.ClaimStatus;
import com.hexaware.Vehicle.Repository.ClaimRepository;
import com.hexaware.Vehicle.Repository.PolicyRepository;
import com.hexaware.Vehicle.Response.ApiResponse;
import com.hexaware.Vehicle.dto.ClaimDto;

@Service
public class ClaimService {

    @Autowired
    private ClaimRepository claimRepository;

    @Autowired
    private PolicyRepository policyRepository;

    public ApiResponse<Claim> createClaim(

            Long policyId,

            ClaimDto dto
    ) {

        Policy policy =
                policyRepository.findById(policyId)

                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Policy Not Found"
                                ));

        User user = policy.getUser();

        Claim claim = new Claim();

        claim.setDescription(dto.getDescription());

        claim.setClaimDate(LocalDate.now());

        claim.setStatus(
                ClaimStatus.SUBMITTED
        );

        claim.setUser(user);

        claim.setPolicy(policy);

        Claim savedClaim =
                claimRepository.save(claim);

        return new ApiResponse<>(
                "Claim Created Successfully",
                201,
                savedClaim
        );
    }

    public ApiResponse<List<Claim>> getClaimsByUser(
            Long userId
    ) {

        List<Claim> claims =
                claimRepository.findByUserId(userId);

        return new ApiResponse<>(
                "Claims Fetched Successfully",
                200,
                claims
        );
    }

    public ApiResponse<Claim> updateClaimStatus(

            Long claimId,

            ClaimStatus status
    ) {

        Claim claim =
                claimRepository.findById(claimId)

                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Claim Not Found"
                                ));

        claim.setStatus(status);

        Claim updatedClaim =
                claimRepository.save(claim);

        return new ApiResponse<>(
                "Claim Status Updated Successfully",
                200,
                updatedClaim
        );
    }
    public ApiResponse<List<Claim>> getAllClaims(){

    	List<Claim> claims=
    	claimRepository.findAll();

    	return new ApiResponse<>(
    	"All Claims Fetched",
    	200,
    	claims
    	);

    	}
}