package com.hexaware.Vehicle.Service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.hexaware.Vehicle.Entity.Proposal;
import com.hexaware.Vehicle.Entity.User;
import com.hexaware.Vehicle.Enum.ProposalStatus;
import com.hexaware.Vehicle.Repository.ProposalRepository;
import com.hexaware.Vehicle.Repository.UserRepository;
import com.hexaware.Vehicle.Response.ApiResponse;
import com.hexaware.Vehicle.dto.ProposalDto;

@Service
public class ProposalService {

    @Autowired
    private ProposalRepository proposalRepository;

    @Autowired
    private UserRepository userRepository;

    public ApiResponse<Proposal> createProposal(ProposalDto dto, Long userId )
    {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User Not Found"));

        Proposal proposal = new Proposal();
        proposal.setVehicleName(dto.getVehicleName());
        proposal.setVehicleNumber(dto.getVehicleNumber());
        proposal.setManufactureYear(dto.getManufactureYear());
        proposal.setSelectedAddOns(dto.getSelectedAddOns());
        proposal.setStatus(ProposalStatus.PROPOSAL_SUBMITTED );
        proposal.setUser(user);
        Proposal savedProposal = proposalRepository.save(proposal);

        return new ApiResponse<>( "Proposal Created Successfully",201,savedProposal);
    }

    public ApiResponse<List<Proposal>> getAllUserProposals( Long userId )
    {
        List<Proposal> proposals = proposalRepository.findByUserId(userId);

        return new ApiResponse<>(  "User Proposals Fetched Successfully",
                200, proposals );
    }

    public ApiResponse<Proposal> getProposalById( Long proposalId) 
    {

        Proposal proposal = proposalRepository.findById(proposalId) .orElseThrow(() ->
                                new RuntimeException( "Proposal Not Found" ));

        return new ApiResponse<>( "Proposal Fetched Successfully",200, proposal);
    }

    public ApiResponse<Proposal> updateProposalStatus(Long proposalId, ProposalStatus status
    ) {
        Proposal proposal = proposalRepository.findById(proposalId)
                        .orElseThrow(() -> new RuntimeException(
                                        "Proposal Not Found"));

        proposal.setStatus(status);

        Proposal updatedProposal = proposalRepository.save(proposal);

        return new ApiResponse<>(
                "Proposal Status Updated Successfully", 200, updatedProposal );
    }

    public ApiResponse<List<Proposal>> getAllProposals(){

    	List<Proposal> proposals=proposalRepository.findAll();

    	return new ApiResponse<>("All Proposals Fetched Successfully",200,proposals);
    	}
}