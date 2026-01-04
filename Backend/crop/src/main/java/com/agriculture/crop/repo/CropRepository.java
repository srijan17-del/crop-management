package com.agriculture.crop.repo;

import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;  // Import JpaRepository
import com.agriculture.crop.model.Crop;

public interface CropRepository extends JpaRepository<Crop, Integer> {  // Change MongoRepository to JpaRepository

    Optional<Crop> findByType(String type);  // Method to find a Crop by its type
    Crop findByName(String name);  // Method to find a Crop by its name

    List<Crop> getCropByFarmerId(int farmerId);
}
