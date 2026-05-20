package com.hexaware.Vehicle.Entity;

import java.time.LocalDate;

import com.hexaware.Vehicle.Enum.ClaimStatus;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "claims")

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Claim {
		@Id
		@GeneratedValue(strategy = GenerationType.IDENTITY)
	    private Long id;
	    private String description;
	    private LocalDate claimDate;
	   
	    @Enumerated(EnumType.STRING)
	    @Column(nullable = false)
	    private ClaimStatus status;

	    @ManyToOne(fetch = FetchType.LAZY)
	    @JoinColumn(name = "user_id", nullable = false)
	    private User user;

	    
	    @ManyToOne(fetch = FetchType.LAZY)
	    @JoinColumn(name = "policy_id", nullable = false)
	    private Policy policy;


		
	   
}
