package com.hexaware.Vehicle.Service;

import java.time.LocalDateTime;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.hexaware.Vehicle.Entity.Payment;
import com.hexaware.Vehicle.Entity.Proposal;
import com.hexaware.Vehicle.Entity.Quote;
import com.hexaware.Vehicle.Enum.PaymentStatus;
import com.hexaware.Vehicle.Enum.ProposalStatus;
import com.hexaware.Vehicle.Repository.PaymentRepository;
import com.hexaware.Vehicle.Repository.ProposalRepository;
import com.hexaware.Vehicle.Repository.QuoteRepository;
import com.hexaware.Vehicle.Response.ApiResponse;
import com.hexaware.Vehicle.dto.PaymentDto;

@Service
public class PaymentService {

    @Autowired
    private PaymentRepository paymentRepository;

    @Autowired
    private QuoteRepository quoteRepository;
    
    @Autowired
    private ProposalRepository proposalRepository;

    public ApiResponse<Payment> makePayment(

            Long quoteId,

            PaymentDto dto
    ) {

        Quote quote =
                quoteRepository.findById(quoteId)

                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Quote Not Found"
                                ));
        if(paymentRepository.findByQuoteId(quoteId).isPresent()){
            throw new RuntimeException("Payment already exists");
        }

        Payment payment = new Payment();

        payment.setAmount(dto.getAmount());

        payment.setTransactionId(
                dto.getTransactionId()
        );

        payment.setPaymentDate(
                LocalDateTime.now()
        );

        payment.setStatus(
                PaymentStatus.SUCCESS
        );
        Proposal proposal=quote.getProposal();

        proposal.setStatus(
        ProposalStatus.PAYMENT_SUCCESS
        );
        proposalRepository.save(proposal);

        payment.setQuote(quote);

        Payment savedPayment =
                paymentRepository.save(payment);

        return new ApiResponse<>(
                "Payment Successful",
                201,
                savedPayment
        );
    }

    public ApiResponse<Payment> getPaymentByQuoteId(
            Long quoteId
    ) {

        Payment payment =
                paymentRepository.findByQuoteId(
                                quoteId
                        )

                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Payment Not Found"
                                ));

        return new ApiResponse<>(
                "Payment Fetched Successfully",
                200,
                payment
        );
    }
}