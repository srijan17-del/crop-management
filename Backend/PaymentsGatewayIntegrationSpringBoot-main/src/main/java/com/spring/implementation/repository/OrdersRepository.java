package com.spring.implementation.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.spring.implementation.model.Orders;

import java.util.List;

public interface OrdersRepository extends JpaRepository<Orders, Integer>{

	Orders findByRazorpayOrderId(String razorpayId);

    List<Orders> findByDealerId(int dealerId);

//    Object findFirstByOrderByIdDesc();
}
