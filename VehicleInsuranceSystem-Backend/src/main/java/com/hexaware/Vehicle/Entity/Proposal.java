package com.hexaware.Vehicle.Entity;


import java.time.LocalDateTime;

import org.hibernate.annotations.CreationTimestamp;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.hexaware.Vehicle.Enum.ProposalStatus;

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
@Table(name = "proposals")

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Proposal {
		@Id
	    @GeneratedValue(strategy = GenerationType.IDENTITY)
	    private Long id;
		@Column(nullable = false)
	    private String vehicleName;
		@Column(nullable = false)
	    private String vehicleNumber;
		@Column(nullable = false)
		private int manufactureYear;
	    private String selectedAddOns;
	   
	    @CreationTimestamp
	    private LocalDateTime createdAt;
	    
	    @Enumerated(EnumType.STRING)
	    @Column(nullable = false)
	    private ProposalStatus status;
	    

	
	    @JsonIgnore
	    @ManyToOne(fetch = FetchType.LAZY)
	    @JoinColumn(name = "user_id", nullable = false)
	    private User user;

	    
	   

		
}
