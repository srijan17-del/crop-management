package com.agriculture.dealerms.feign;

import com.agriculture.crop.model.Crop;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.List;

@FeignClient(name = "CROP-MICROSERVICE", url = "http://localhost:8080/crop") // Adjust URL to Crop Service
public interface CropInterface {

	 @GetMapping("/ListCrop")
	    ResponseEntity<List<Crop>> getAllCrop();

	 @GetMapping("/ListCrop/{id}")
	    ResponseEntity<Crop> getCropById(@PathVariable("id") int id);

	 @GetMapping("/s/{name}")
	    ResponseEntity<Crop> findByName(@PathVariable("name") String name);
}
