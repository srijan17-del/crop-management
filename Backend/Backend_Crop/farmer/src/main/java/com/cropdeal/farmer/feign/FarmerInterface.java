package com.cropdeal.farmer.feign;

import com.agriculture.crop.model.Crop;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.util.List;

@FeignClient(name = "CROP-MICROSERVICE", url = "http://localhost:8080/crop") // Adjust the URL based on CropService URL
public interface FarmerInterface {

    @PostMapping("/addCrop")
    ResponseEntity<Crop> addCrop(@Valid @RequestBody Crop crop);

    @GetMapping("/ListCrop")
    ResponseEntity<List<Crop>> getAllCrop();

    @GetMapping("/ListCrop/{id}")
    ResponseEntity<Crop> getCropById(@PathVariable("id") int id);

    @DeleteMapping("/deleteCrop/{id}")
    ResponseEntity<HttpStatus> deleteCrop(@PathVariable("id") int id);

    @DeleteMapping("/deleteAllCrops")
    ResponseEntity<String> deleteAllCrops();

    @PutMapping("/updateCrop/{id}")
    ResponseEntity<Crop> updateCrop(@Valid @RequestBody Crop crop, @PathVariable("id") int id);

    @GetMapping("/s/{name}")
    ResponseEntity<Crop> findByName(@PathVariable("name") String name);
}



