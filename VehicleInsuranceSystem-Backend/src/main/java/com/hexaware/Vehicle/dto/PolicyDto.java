package com.hexaware.Vehicle.dto;

import java.time.LocalDate;

import jakarta.validation.constraints.Future;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PolicyDto {

    @NotBlank(message = "Policy name is required")
    private String name;

    @NotBlank(message = "Vehicle type is required")
    private String vehicleType;

    @NotBlank(message = "Coverage type is required")
    private String coverageType;

    @NotNull(message = "Base price is required")
    private Double basePrice;

    private String description;

    private String addOns;

    @Future(message = "End date must be future date")
    private LocalDate endDate;
}