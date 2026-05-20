package com.hexaware.Vehicle.Entity;

import java.time.LocalDate;

import com.hexaware.Vehicle.Enum.PolicyStatus;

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
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "policies")

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Policy {
		@Id
	    @GeneratedValue(strategy = GenerationType.IDENTITY)
	    private Long id;
		@Column(nullable = false)
		private String name;

		@Column(nullable = false)
		private String vehicleType;

		@Column(nullable = false)
		private String coverageType;

		@Column(nullable = false)
		private double basePrice;
	    private String description;
	    private String addOns;
	    @Column(nullable = false)
	    private LocalDate startDate;
	    @Column(nullable = false)
	    private LocalDate endDate;
	    
	    @ManyToOne(fetch = FetchType.LAZY)
	    @JoinColumn(name = "user_id", nullable = false)
	    private User user;
	    
	    @OneToOne(fetch = FetchType.LAZY)
	    @JoinColumn(name = "proposal_id", unique = true)
	    private Proposal proposal;
	    
	    @Enumerated(EnumType.STRING)
	    @Column(nullable = false)
	    private PolicyStatus status;

		
}
