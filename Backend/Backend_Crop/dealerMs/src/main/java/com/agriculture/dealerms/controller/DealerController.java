package com.agriculture.dealerms.controller;

import java.util.List;
import java.util.Map;
import java.util.Optional;

import javax.validation.Valid;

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
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.agriculture.crop.model.Crop;
import com.agriculture.dealerms.exceptions.DealerNotFoundException;
import com.agriculture.dealerms.exceptions.NoProperDataException;
import com.agriculture.dealerms.feign.CropInterface;
import com.agriculture.dealerms.feign.OrdersClient;
import com.agriculture.dealerms.model.Dealer;
import com.agriculture.dealerms.service.DealerServiceImp;
import com.spring.implementation.model.Orders;

import io.swagger.annotations.ApiOperation;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@RestController
@RequestMapping("/dealer")
@Validated
@CrossOrigin("*")
public class DealerController {
    Logger logger = LoggerFactory.getLogger(DealerController.class);

    @Autowired
    private DealerServiceImp dealerServiceimpl;
    
    
    ////////////////////////
    
    @Autowired
    private OrdersClient ordersClient;
    
    @ApiOperation(value = "Create Order")
    @PostMapping("/createOrder")
    public ResponseEntity<Orders> createOrder(@RequestBody Orders orders) {
        return ordersClient.createOrder(orders);
    }

    @ApiOperation(value = "Payment Callback")
    @PostMapping("/paymentCallback")
    public String paymentCallback(@RequestParam Map<String, String> response) {
        return ordersClient.paymentCallback(response);
    }

    @ApiOperation(value = "Orders Page")
    @GetMapping("/orders")
    public String ordersPage() {
        return ordersClient.ordersPage();
    }

    
    ////////////////////////
    
    
    
    @Autowired
    private CropInterface cropInterface; // Feign client for CropService

    @ApiOperation(value = "Add Dealer", response = Dealer.class)
    @PostMapping("/addDealer")
    public ResponseEntity<Dealer> addDealer(@RequestBody Dealer dealer) throws NoProperDataException {
        if (dealer != null) {
            dealerServiceimpl.addDealer(dealer);
            logger.info("Added dealer: {}", dealer);
            return new ResponseEntity<>(dealer, HttpStatus.CREATED);
        } else {
            throw new NoProperDataException("Please fill fields");
        }
    }

    @ApiOperation(value = "List all dealers", response = Iterable.class)
    @GetMapping("/ListDealer")
    public ResponseEntity<List<Dealer>> getAllDealer() throws DealerNotFoundException {
        List<Dealer> dealers = dealerServiceimpl.getAllDealer();
        logger.info("Starting of get mapping");

        if (!dealers.isEmpty()) {
            logger.info("Dealers: {}", dealers);
            return new ResponseEntity<>(dealers, HttpStatus.OK);
        } else {
            logger.error("No dealers found");
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        }
    }

    @ApiOperation(value = "List dealers by id", response = Dealer.class)
    @GetMapping("/ListDealer/{id}")
    public ResponseEntity<Dealer> getDealer(@PathVariable int id) throws DealerNotFoundException {
        Optional<Dealer> dealerData = dealerServiceimpl.findById(id);

        if (dealerData.isPresent()) {
            Dealer dealer = dealerData.get();
            logger.info("Found dealer: {}", dealer);
            return new ResponseEntity<>(dealer, HttpStatus.OK);
        } else {
            logger.error("No dealer found with id: {}", id);
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }

    @ApiOperation(value = "Delete dealer by id", response = Dealer.class)
    @DeleteMapping("/deleteDealer/{id}")
    public ResponseEntity<HttpStatus> deleteDealer(@PathVariable int id) throws DealerNotFoundException {
        try {
            dealerServiceimpl.deleteById(id);
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        } catch (Exception e) {
            logger.error("Error deleting dealer with id: {}", id, e);
            return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @ApiOperation(value = "Delete all dealers", response = Dealer.class)
    @DeleteMapping("/deleteAllDealers")
    public ResponseEntity<String> deleteAllDealers() {
        try {
            dealerServiceimpl.deleteAll();
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        } catch (Exception e) {
            logger.error("Error deleting all dealers", e);
            return new ResponseEntity<>(e.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @ApiOperation(value = "Update dealer by id", response = Dealer.class)
    @PutMapping("/updateDealer/{id}")
    public ResponseEntity<Dealer> updateDealer(@Valid @RequestBody Dealer dealer, @PathVariable int id) {
        Optional<Dealer> dealerData = dealerServiceimpl.findById(id);
        
        if (dealerData.isPresent()) {
            Dealer existingDealer = dealerData.get();
            existingDealer.setName(dealer.getName());
            return new ResponseEntity<>(dealerServiceimpl.save(existingDealer), HttpStatus.OK);
        } else {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }

//Get All Crops
    @GetMapping("/ListCrop")
    public ResponseEntity<List<Crop>> getAllCrops() {
        return cropInterface.getAllCrop();
    }

    @GetMapping("/ListCrop/{id}")
    public ResponseEntity<Crop> getCropById(@PathVariable("id") int id) {
        return cropInterface.getCropById(id);
    }

// Get Crop by Name
    @GetMapping("/s/{name}")
    public ResponseEntity<Crop> findByName(@PathVariable("name") String name) {
        return cropInterface.findByName(name);
    }
}
