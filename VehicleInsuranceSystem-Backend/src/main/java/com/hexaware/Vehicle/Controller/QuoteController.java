package com.hexaware.Vehicle.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.hexaware.Vehicle.Entity.Quote;
import com.hexaware.Vehicle.Response.ApiResponse;
import com.hexaware.Vehicle.Service.QuoteService;
import com.hexaware.Vehicle.dto.QuoteDto;

import jakarta.validation.Valid;

@CrossOrigin(origins="http://localhost:3000")
@RestController
@RequestMapping("/api/quote")
public class QuoteController {

    @Autowired
    private QuoteService quoteService;
    
    //quotation generated for that proposalId
    @PostMapping("/generate/{proposalId}")
    public ResponseEntity<ApiResponse<Quote>> generateQuote( @PathVariable Long proposalId, @Valid @RequestBody QuoteDto dto) {

        return ResponseEntity.status(201).body(quoteService.generateQuote( proposalId,dto));
    }
    
    //user views the quotation
    @GetMapping("/{proposalId}")
    public ResponseEntity<ApiResponse<Quote>> getQuoteByProposalId( @PathVariable Long proposalId) {

        return ResponseEntity.ok(quoteService.getQuoteByProposalId(proposalId));
    }
}
