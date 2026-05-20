package com.hexaware.Vehicle.dto;

import com.hexaware.Vehicle.Enum.UserRole;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ResponseDto {
	private String jwt;
    private UserRole userRole;
    private Long userId;
    private String email;
}
