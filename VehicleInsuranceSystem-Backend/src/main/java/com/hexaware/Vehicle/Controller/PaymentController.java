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

import com.hexaware.Vehicle.Entity.Payment;
import com.hexaware.Vehicle.Response.ApiResponse;
import com.hexaware.Vehicle.Service.PaymentService;
import com.hexaware.Vehicle.dto.PaymentDto;

import jakarta.validation.Valid;

@CrossOrigin(origins="http://localhost/3000")
@RestController
@RequestMapping("/api/payment")
public class PaymentController {

    @Autowired
    private PaymentService paymentService;

    //make payment for that quotation
    @PostMapping("/pay/{quoteId}")
    public ResponseEntity<ApiResponse<Payment>>
    makePayment(@PathVariable Long quoteId, @Valid @RequestBody PaymentDto dto) {

        return ResponseEntity.status(201).body(paymentService.makePayment(quoteId,dto));
    }

    @GetMapping("/{quoteId}")
    public ResponseEntity<ApiResponse<Payment>> getPaymentByQuoteId( @PathVariable Long quoteId) {

        return ResponseEntity.ok(paymentService.getPaymentByQuoteId(quoteId));
    }
}
