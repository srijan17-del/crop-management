package com.spring.implementation.controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import com.razorpay.RazorpayException;
import com.spring.implementation.model.Orders;
import com.spring.implementation.service.OrderService;

@Controller
@RequestMapping("/orders")
@CrossOrigin("*")
public class OrdersController {
	
	@Autowired
	private OrderService orderService;
	
	@GetMapping("/orders")
	public String ordersPage() {
		return "orders";
	}
	
	@PostMapping(value = "/createOrder", produces = "application/json")
	@ResponseBody
	public ResponseEntity<Orders> createOrder(@RequestBody Orders orders) throws RazorpayException{
		Orders razorpayOrder = orderService.createOrder(orders);
		return new ResponseEntity<>(razorpayOrder,HttpStatus.CREATED);
	}
	
	@PostMapping("/paymentCallback")
	public String paymentCallback(@RequestParam Map<String, String> response) {
		 	orderService.updateStatus(response);
		 	return "success";
		
	}

	@GetMapping("/listOrders/{dealerId}")
	public ResponseEntity<List<Orders>> listOrders(@PathVariable("dealerId") int dealerId) {
		return new ResponseEntity<List<Orders>>( orderService.listOrders(dealerId), HttpStatus.OK);

	}

//	@GetMapping("/viewLastOrder")
//	public ResponseEntity<?> viewLastOrder() {
//		return new ResponseEntity<>(orderService.viewOrder(), HttpStatus.OK);
//
//	}
}
