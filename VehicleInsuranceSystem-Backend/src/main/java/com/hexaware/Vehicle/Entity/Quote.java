package com.hexaware.Vehicle.Entity;

import java.time.LocalDate;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "quotes")

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Quote {
		@Id
	    @GeneratedValue(strategy = GenerationType.IDENTITY)
	    private Long id;
		@Column(nullable = false)
	    private Double premiumAmount;
		@Column(nullable = false)
	    private LocalDate validUntil;
		
		private LocalDate createdAt = LocalDate.now();
		
		@JsonIgnore
		@OneToOne(fetch = FetchType.LAZY)
	    @JoinColumn(name = "proposal_id", nullable = false)
	    private Proposal proposal;

		@JsonIgnore
	    @OneToOne(mappedBy = "quote")
	    private Payment payment;
}
