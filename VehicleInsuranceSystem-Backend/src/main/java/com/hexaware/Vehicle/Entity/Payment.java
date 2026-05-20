package com.hexaware.Vehicle.Entity;

import java.time.LocalDateTime;

import org.hibernate.annotations.CreationTimestamp;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.hexaware.Vehicle.Enum.PaymentStatus;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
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
@Table(name = "payments")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Payment {
	@Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Double amount;

    private String transactionId;
    @CreationTimestamp
    private LocalDateTime paymentDate;
   	@Enumerated(EnumType.STRING)
   	@Column(nullable = false)
   	private PaymentStatus status = PaymentStatus.PENDING;
   	
   	@JsonIgnore
   	@OneToOne(fetch = FetchType.LAZY)
   	@JoinColumn(name = "quote_id", nullable = false)
   	private Quote quote;
   	
}
