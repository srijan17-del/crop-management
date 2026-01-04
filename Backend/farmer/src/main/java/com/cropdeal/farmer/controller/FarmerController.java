package com.cropdeal.farmer.controller;

import java.util.List;
import java.util.Optional;

import javax.validation.Valid;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.agriculture.crop.model.Crop;
import com.cropdeal.farmer.exceptions.FarmerNotFoundException;
import com.cropdeal.farmer.exceptions.NoProperDataException;
import com.cropdeal.farmer.feign.FarmerInterface;
import com.cropdeal.farmer.model.Farmer;
import com.cropdeal.farmer.service.FarmerServiceImp;

import io.swagger.annotations.ApiOperation;

@RestController
@RequestMapping("/farmer")
@Validated
@CrossOrigin("*")
public class FarmerController {

    Logger logger = LoggerFactory.getLogger(FarmerController.class);

    @Autowired
    private FarmerServiceImp farmerServiceimpl;

    @Autowired
    private FarmerInterface farmerInterface; // Inject the Feign client here

    // Farmer-related methods (existing)
    @ApiOperation(value = "Add Farmers", response = Farmer.class)
    @PostMapping("/addFarmer")
    public ResponseEntity<Farmer> addFarmer(@RequestBody Farmer farmer) throws NoProperDataException {
        if (farmer != null) {
            farmerServiceimpl.addFarmer(farmer);
            logger.info("added farmer");
            return new ResponseEntity<>(farmer, HttpStatus.CREATED);
        } else {
            throw new NoProperDataException("Please fill fields");
        }
    }

    @ApiOperation(value = "List all farmers", response = Iterable.class)
    @GetMapping("/ListFarmer")
    public ResponseEntity<List<Farmer>> getAllFarmer() {
        List<Farmer> farmers = farmerServiceimpl.getAllFarmer();
        logger.info("starting of get mapping");
        if (farmers.isEmpty()) {
            logger.info("no farmer found");
            return new ResponseEntity<>(farmers, HttpStatus.NO_CONTENT);
        } else {
            logger.info("farmers are {}", farmers);
            return new ResponseEntity<>(farmers, HttpStatus.OK);
        }
    }

    @ApiOperation(value = "List farmers by id", response = Farmer.class)
    @GetMapping("/ListFarmer/{id}")
    public ResponseEntity<Farmer> getFarmer(@Valid @PathVariable int id) throws FarmerNotFoundException {
        logger.info("starting of get mapping");
        Farmer farmer = farmerServiceimpl.getFarmer(id);
        if (farmer.getId() != 0) {
            logger.info("farmer are {}", farmer);
            return new ResponseEntity<>(farmer, HttpStatus.OK);
        } else {
            logger.info("no farmer found");
            return new ResponseEntity<>(farmer, HttpStatus.NOT_FOUND);
        }
    }

    @ApiOperation(value = "Delete farmer by id", response = Farmer.class)
    @DeleteMapping("/deleteFarmer/{id}")
    public ResponseEntity<HttpStatus> deleteFarmer(@Valid @PathVariable int id) {
        try {
            farmerServiceimpl.deleteById(id);
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @ApiOperation(value = "Delete all farmers", response = Farmer.class)
    @DeleteMapping("/deleteAllFarmer")
    public ResponseEntity<String> deleteAllFarmer() {
        try {
            farmerServiceimpl.deleteAll();
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        } catch (Exception e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @ApiOperation(value = "Update farmer by id", response = Farmer.class)
    @PutMapping("/updateFarmer/{id}")
    public ResponseEntity<Farmer> updateFarmer(@Valid @RequestBody Farmer farmer, @PathVariable int id) {
        Optional<Farmer> farmerdata = farmerServiceimpl.findById(id);
        if (farmerdata.isPresent()) {
            Farmer c = farmerdata.get();
            c.setName(farmer.getName());
            return new ResponseEntity<>(farmerServiceimpl.save(c), HttpStatus.OK);
        } else {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }
//    @ApiOperation(value = "Update farmer by id", response = Farmer.class)
//    @PutMapping("/updateFarmer/{email}")
//    public ResponseEntity<Farmer> updateFarmerByEmail(@Valid @RequestBody Farmer farmer, @PathVariable String email) {
//        Optional<Farmer> farmerdata = farmerServiceimpl.findByEmail(email);
//        if (farmerdata.isPresent()) {
//            Farmer c = farmerdata.get();
//            c.setName(farmer.getName());
//            c.setName(farmer.getName());
//            return new ResponseEntity<>(farmerServiceimpl.save(c), HttpStatus.OK);
//        } else {
//            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
//        }
//    }

    // New Crop-related methods using Feign client
    @PostMapping("/addCrop")
    public ResponseEntity<Crop> addCrop(@Valid @RequestBody Crop crop) {
        return farmerInterface.addCrop(crop);
    }

    @GetMapping("/ListCrop")
    public ResponseEntity<List<Crop>> getAllCrops() {
        return farmerInterface.getAllCrop();
    }

    @GetMapping("/ListCrop/{id}")
    public ResponseEntity<Crop> getCropById(@PathVariable("id") int id) {
        return farmerInterface.getCropById(id);
    }

    @DeleteMapping("/deleteCrop/{id}")
    public ResponseEntity<HttpStatus> deleteCrop(@PathVariable("id") int id) {
        return farmerInterface.deleteCrop(id);
    }

    @DeleteMapping("/deleteAllCrops")
    public ResponseEntity<String> deleteAllCrops() {
        return farmerInterface.deleteAllCrops();
    }

    @PutMapping("/updateCrop/{id}")
    public ResponseEntity<Crop> updateCrop(@Valid @RequestBody Crop crop, @PathVariable("id") int id) {
        return farmerInterface.updateCrop(crop, id);
    }

    @GetMapping("/s/{name}")
    public ResponseEntity<Crop> findByName(@PathVariable("name") String name) {
        return farmerInterface.findByName(name);
    }
}