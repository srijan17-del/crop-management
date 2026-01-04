package com.agriculture.dealerms.repo;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.agriculture.dealerms.model.Dealer;

@Repository
public interface DealerRepository extends JpaRepository<Dealer, Integer> {
    // Optional<Dealer> findByType(String type);
    Optional<Dealer> findByName(String name);
}
