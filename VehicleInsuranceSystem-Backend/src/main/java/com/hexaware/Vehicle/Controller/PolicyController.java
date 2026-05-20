package com.hexaware.Vehicle.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.hexaware.Vehicle.Entity.Policy;
import com.hexaware.Vehicle.Response.ApiResponse;
import com.hexaware.Vehicle.Service.PolicyService;
import com.hexaware.Vehicle.dto.PolicyDto;

import jakarta.validation.Valid;

@CrossOrigin(origins="http://localhost/3000")
@RestController
@RequestMapping("/api/policy")
public class PolicyController {

    @Autowired
    private PolicyService policyService;
    
    //officer creates policy after payment success
    @PostMapping("/create/{proposalId}")
    public ResponseEntity<ApiResponse<Policy>> createPolicy( @PathVariable Long proposalId, @Valid @RequestBody PolicyDto dto) {

        return ResponseEntity.status(201).body( policyService.createPolicy( proposalId, dto));
    }
    
    //get all the policies by a user
    @GetMapping("/user/{userId}")
    public ResponseEntity<ApiResponse<List<Policy>>>
    getPoliciesByUser( @PathVariable Long userId) {

        return ResponseEntity.ok(policyService.getPoliciesByUser(userId));
    }

    @GetMapping("/{policyId}")
    public ResponseEntity<ApiResponse<Policy>> getPolicyById( @PathVariable Long policyId) {

        return ResponseEntity.ok(policyService.getPolicyById(policyId));
    }
    @PutMapping("/activate/{policyId}")
    public ResponseEntity<ApiResponse<Policy>>
    activatePolicy(@PathVariable Long policyId){

        return ResponseEntity.ok(
            policyService.activatePolicy(policyId)
        );
    }
    @GetMapping("/all")
    public ResponseEntity<ApiResponse<List<Policy>>> getAllPolicies(){

        return ResponseEntity.ok(
                policyService.getAllPolicies()
        );
    }
}
