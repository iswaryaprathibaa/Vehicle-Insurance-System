package com.hexaware.Vehicle.Repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.hexaware.Vehicle.Entity.Quote;

@Repository
public interface QuoteRepository extends JpaRepository<Quote,Long>{
	 Optional<Quote> findByProposalId(Long proposalId);
}
