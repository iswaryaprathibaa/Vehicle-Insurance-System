package com.hexaware.Vehicle.dto;

import java.time.LocalDate;

import jakarta.validation.constraints.Future;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class QuoteDto {

    @NotNull(message = "Premium amount is required")
    private Double premiumAmount;

    @Future(message = "Valid until must be future date")
    private LocalDate validUntil;
}