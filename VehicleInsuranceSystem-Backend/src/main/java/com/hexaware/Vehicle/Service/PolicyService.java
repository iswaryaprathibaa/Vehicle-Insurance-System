package com.hexaware.Vehicle.Service;

import java.time.LocalDate;
import java.util.List;

import org.jspecify.annotations.Nullable;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.hexaware.Vehicle.Entity.Policy;
import com.hexaware.Vehicle.Entity.Proposal;
import com.hexaware.Vehicle.Entity.User;
import com.hexaware.Vehicle.Enum.PolicyStatus;
import com.hexaware.Vehicle.Repository.PolicyRepository;
import com.hexaware.Vehicle.Repository.ProposalRepository;
import com.hexaware.Vehicle.Response.ApiResponse;
import com.hexaware.Vehicle.dto.PolicyDto;

@Service
public class PolicyService {

    @Autowired
    private PolicyRepository policyRepository;

    @Autowired
    private ProposalRepository proposalRepository;

    public ApiResponse<Policy> createPolicy(

            Long proposalId,

            PolicyDto dto
    ) {
    	if(policyRepository.findByProposalId(proposalId).isPresent()){
    	    throw new RuntimeException("Policy already exists");
    	}
        Proposal proposal =
                proposalRepository.findById(proposalId)

                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Proposal Not Found"
                                ));

        User user = proposal.getUser();

        Policy policy = new Policy();
       
        policy.setName(dto.getName());

        policy.setVehicleType(dto.getVehicleType());

        policy.setCoverageType(dto.getCoverageType());

        policy.setBasePrice(dto.getBasePrice());

        policy.setDescription(dto.getDescription());

        policy.setAddOns(dto.getAddOns());

        policy.setStartDate(LocalDate.now());

        policy.setEndDate(dto.getEndDate());

        policy.setStatus(PolicyStatus.ACTIVE);

        policy.setUser(user);

        policy.setProposal(proposal);

        Policy savedPolicy =
                policyRepository.save(policy);

        return new ApiResponse<>(
                "Policy Created Successfully",
                201,
                savedPolicy
        );
    }

    public ApiResponse<List<Policy>> getPoliciesByUser(
            Long userId
    ) {

        List<Policy> policies =
                policyRepository.findByUserId(userId);

        return new ApiResponse<>(
                "Policies Fetched Successfully",
                200,
                policies
        );
    }

    public ApiResponse<Policy> getPolicyById(
            Long policyId
    ) {

        Policy policy =
                policyRepository.findById(policyId)

                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Policy Not Found"
                                ));

        return new ApiResponse<>(
                "Policy Fetched Successfully",
                200,
                policy
        );
    }

    public ApiResponse<Policy> activatePolicy(Long policyId){

        Policy policy = policyRepository.findById(policyId)
                .orElseThrow(() ->
                        new RuntimeException("Policy Not Found"));

        policy.setStatus(PolicyStatus.ACTIVE);

        Policy updatedPolicy = policyRepository.save(policy);

        return new ApiResponse<>(
                "Policy Activated Successfully",
                200,
                updatedPolicy
        );
    }
    public ApiResponse<List<Policy>> getAllPolicies(){

        List<Policy> policies = policyRepository.findAll();

        return new ApiResponse<>(
                "Policies Fetched Successfully", 200,policies);
    }
}
