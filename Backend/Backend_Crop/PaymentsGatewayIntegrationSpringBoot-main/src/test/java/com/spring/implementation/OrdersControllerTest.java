package com.spring.implementation;

import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import java.util.*;

import com.spring.implementation.controller.OrdersController;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import com.razorpay.RazorpayException;
import com.spring.implementation.model.Orders;
import com.spring.implementation.service.OrderService;

@WebMvcTest(OrdersController.class)
public class OrdersControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private OrderService orderService;

    @Test
    public void testOrdersPage() throws Exception {
        mockMvc.perform(get("/orders/orders"))
                .andExpect(status().isOk())
                .andExpect(view().name("orders"));
    }

    @Test
    public void testCreateOrder() throws Exception {
        Orders order = new Orders();
        Orders createdOrder = new Orders();
        when(orderService.createOrder(any(Orders.class))).thenReturn(createdOrder);

        mockMvc.perform(post("/orders/createOrder")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"orderId\":1,\"amount\":1000}"))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.orderId").value(createdOrder.getOrderId()));
    }

    @Test
    public void testPaymentCallback() throws Exception {
        Map<String, String> response = new HashMap<>();
        response.put("status", "success");

        mockMvc.perform(post("/orders/paymentCallback")
                        .param("status", "success"))
                .andExpect(status().isOk())
                .andExpect(view().name("success"));

        verify(orderService, times(1)).updateStatus(response);
    }

    @Test
    public void testListOrders() throws Exception {
        List<Orders> ordersList = new ArrayList<>();
        when(orderService.listOrders(anyInt())).thenReturn(ordersList);

        mockMvc.perform(get("/orders/listOrders/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$").isArray());
    }
}
