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

import com.hexaware.Vehicle.Entity.Proposal;
import com.hexaware.Vehicle.Enum.ProposalStatus;
import com.hexaware.Vehicle.Response.ApiResponse;
import com.hexaware.Vehicle.Service.ProposalService;
import com.hexaware.Vehicle.dto.ProposalDto;

import jakarta.validation.Valid;

@CrossOrigin(origins="http://localhost:3000")
@RestController
@RequestMapping("/api/proposal")
public class ProposalController {

    @Autowired
    private ProposalService proposalService;

    //user create proposal
    @PostMapping("/create/{userId}")
    public ResponseEntity<ApiResponse<Proposal>> createProposal( @Valid @RequestBody ProposalDto dto,@PathVariable Long userId) {

        return ResponseEntity.status(201).body(proposalService.createProposal(dto,userId ));
    }

    //get all the proposals by the logged-in user
    @GetMapping("/user/{userId}")
    public ResponseEntity<ApiResponse<List<Proposal>>>getAllUserProposals( @PathVariable Long userId) 
    {

        return ResponseEntity.ok(proposalService.getAllUserProposals(userId));
    }

    //display proposal details by id
    @GetMapping("/{proposalId}")
    public ResponseEntity<ApiResponse<Proposal>> getProposalById( @PathVariable Long proposalId)
    {
        return ResponseEntity.ok( proposalService.getProposalById(proposalId) );
    }

    @PutMapping("/status/{proposalId}")
    public ResponseEntity<ApiResponse<Proposal>> updateProposalStatus( @PathVariable Long proposalId, @RequestParam  ProposalStatus status)
    {

        return ResponseEntity.ok(
                proposalService.updateProposalStatus( proposalId,status ) );
    }
    //all the proposals of all users
    @GetMapping("/all")
    public ResponseEntity<ApiResponse<List<Proposal>>> getAllProposals(){

    return ResponseEntity.ok(proposalService.getAllProposals());
    }
}