package com.example.ecom.service;

import com.example.ecom.entity.OrderEntity;
import com.example.ecom.repository.OrderRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
public class OrderService {
    private final OrderRepository repo;

    public OrderService(OrderRepository repo) { this.repo = repo; }

    public OrderEntity placeOrder(OrderEntity order) {
        order.setCreatedAt(LocalDateTime.now());
        order.setStatus("PLACED");
        order.setTrackingId("TRK-" + UUID.randomUUID().toString().substring(0,8).toUpperCase());
        return repo.save(order);
    }

    public OrderEntity findByTracking(String trackingId) {
        return repo.findByTrackingId(trackingId).orElse(null);
    }
}
