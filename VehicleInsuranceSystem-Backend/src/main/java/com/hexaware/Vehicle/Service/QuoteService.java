package com.hexaware.Vehicle.Service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.hexaware.Vehicle.Entity.Proposal;
import com.hexaware.Vehicle.Entity.Quote;
import com.hexaware.Vehicle.Enum.ProposalStatus;
import com.hexaware.Vehicle.Repository.ProposalRepository;
import com.hexaware.Vehicle.Repository.QuoteRepository;
import com.hexaware.Vehicle.Response.ApiResponse;
import com.hexaware.Vehicle.dto.QuoteDto;

@Service
public class QuoteService {

    @Autowired
    private QuoteRepository quoteRepository;

    @Autowired
    private ProposalRepository proposalRepository;

    public ApiResponse<Quote> generateQuote(Long proposalId, QuoteDto dto) {

        Proposal proposal =
                proposalRepository.findById(proposalId).orElseThrow(() ->
                                new RuntimeException("Proposal Not Found"));

        Quote quote = new Quote();

        quote.setPremiumAmount(dto.getPremiumAmount());
        quote.setValidUntil(dto.getValidUntil());
        quote.setProposal(proposal);

        Quote savedQuote =quoteRepository.save(quote);

        proposal.setStatus( ProposalStatus.QUOTE_GENERATED);

        proposalRepository.save(proposal);
        
        return new ApiResponse<>(
                "Quote Generated Successfully",
                201,
                savedQuote
        );
    }

    public ApiResponse<Quote> getQuoteByProposalId(
            Long proposalId
    ) {

        Quote quote =
                quoteRepository.findByProposalId(
                                proposalId
                        )

                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Quote Not Found"
                                ));

        return new ApiResponse<>(
                "Quote Fetched Successfully",
                200,
                quote
        );
    }
}
