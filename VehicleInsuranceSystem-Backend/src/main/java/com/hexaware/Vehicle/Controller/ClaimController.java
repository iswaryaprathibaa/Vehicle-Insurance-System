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
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.hexaware.Vehicle.Entity.Claim;
import com.hexaware.Vehicle.Enum.ClaimStatus;
import com.hexaware.Vehicle.Response.ApiResponse;
import com.hexaware.Vehicle.Service.ClaimService;
import com.hexaware.Vehicle.dto.ClaimDto;

import jakarta.validation.Valid;

@CrossOrigin(origins="http://localhost/3000")
@RestController
@RequestMapping("/api/claim")
public class ClaimController {

    @Autowired
    private ClaimService claimService;
    
    
    //user create claim with the activated policy
    @PostMapping("/create/{policyId}")
    public ResponseEntity<ApiResponse<Claim>> createClaim( @PathVariable Long policyId, @Valid @RequestBody ClaimDto dto) {

        return ResponseEntity.status(201).body(claimService.createClaim(policyId,dto));
    }
    
    //fetch all the claiams by a user
    @GetMapping("/user/{userId}")
    public ResponseEntity<ApiResponse<List<Claim>>> getClaimsByUser(@PathVariable Long userId) {

        return ResponseEntity.ok(claimService.getClaimsByUser(userId));
    }
    //officer reviews claim
    @PutMapping("/status/{claimId}")
    public ResponseEntity<ApiResponse<Claim>> updateClaimStatus( @PathVariable Long claimId, @RequestParam ClaimStatus status) {

        return ResponseEntity.ok(claimService.updateClaimStatus( claimId,status));
    }
    //display all the claims of all users
    @GetMapping("/all")
    public ResponseEntity<ApiResponse<List<Claim>>> getAllClaims(){

    return ResponseEntity.ok(
    claimService.getAllClaims()
    );

    }
}