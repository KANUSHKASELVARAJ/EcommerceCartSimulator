package com.example.ecom.controller;

import java.util.List;
import java.util.Map;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.ecom.entity.OrderEntity;
import com.example.ecom.service.OrderService;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "*")
public class OrderController {

    private final OrderService svc;

    public OrderController(OrderService svc) {
        this.svc = svc;
    }

    @PostMapping("/place")
    public OrderEntity place(@RequestBody OrderEntity order) {
        return svc.placeOrder(order);
    }

    @GetMapping("/tracking/{id}")
    public Object tracking(@PathVariable String id) {
        OrderEntity o = svc.findByTracking(id);
        if (o == null) return Map.of("error", "not found");

        List<String> timeline = List.of("ORDERED", "PACKED", "SHIPPED", "OUT_FOR_DELIVERY", "DELIVERED");

        // ✅ Use the status directly from database
        String currentStatus = o.getStatus(); // e.g., "PLACED", "DELIVERED", etc.

        // Optional: If your database uses "PLACED" instead of "ORDERED", adjust mapping:
        if ("PLACED".equalsIgnoreCase(currentStatus)) {
            currentStatus = "ORDERED";
        }

        return Map.of(
                "trackingId", o.getTrackingId(),
                "currentStatus", currentStatus,
                "timeline", timeline
        );
    }
}
