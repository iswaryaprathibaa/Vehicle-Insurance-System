package com.hexaware.Vehicle.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.hexaware.Vehicle.Entity.Proposal;
import com.hexaware.Vehicle.Enum.ProposalStatus;

@Repository
public interface ProposalRepository extends JpaRepository<Proposal,Long>{
		List<Proposal> findByUserId(Long userId);

	    List<Proposal> findByStatus(ProposalStatus status);
}
