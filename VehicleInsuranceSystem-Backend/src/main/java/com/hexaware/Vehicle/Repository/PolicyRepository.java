package com.hexaware.Vehicle.Repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.hexaware.Vehicle.Entity.Policy;

@Repository
public interface PolicyRepository extends JpaRepository<Policy,Long> {

    List<Policy> findByUserId(Long userId);

    Optional<Policy> findByProposalId(Long proposalId);
}