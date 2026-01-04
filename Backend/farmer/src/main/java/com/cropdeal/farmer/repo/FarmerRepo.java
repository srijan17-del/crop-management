package com.cropdeal.farmer.repo;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository; // Changed to JpaRepository
import com.cropdeal.farmer.model.Farmer;

public interface FarmerRepo extends JpaRepository<Farmer, Integer> { // Changed to JpaRepository
    Optional<Farmer> findByName(String name);

    Optional<Farmer> findByEmail(String email);
}