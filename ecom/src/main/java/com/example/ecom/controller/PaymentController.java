package com.example.ecom.controller;

import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/payments")
@CrossOrigin(origins = "*")
public class PaymentController {

    @PostMapping("/mock")
    public Map<String, Object> mockPayment(@RequestBody Map<String, Object> body) {
        String tx = "PAY-" + UUID.randomUUID().toString().substring(0, 10).toUpperCase();
        return Map.of(
                "status", "SUCCESS",
                "transactionId", tx,
                "amount", body.get("amount")
        );
    }
}
