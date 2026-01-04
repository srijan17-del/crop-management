package com.agriculture.dealerms.feign;

import java.util.Map;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.spring.implementation.model.Orders;


@FeignClient(name = "RAZORPAYPAYMENTINTERGTION", url = "http://localhost:8080/orders")
public interface OrdersClient {
    @PostMapping("/createOrder")
    ResponseEntity<Orders> createOrder(@RequestBody Orders orders);

    @PostMapping("/paymentCallback")
    String paymentCallback(@RequestParam Map<String, String> response);

    @GetMapping("/orders")
    String ordersPage();

//    // New endpoint to fetch orders by dealer ID
//    @GetMapping("/dealerOrders/{dealerId}")
//    ResponseEntity<List<Orders>> getOrdersByDealerId(@PathVariable("dealerId") int dealerId);
}
