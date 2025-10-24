package com.example.ecom.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "orders")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrderEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String trackingId;
    private double totalAmount;
    private String status; // e.g., PLACED, SHIPPED, DELIVERED

    private LocalDateTime createdAt;

    @OneToMany(cascade = CascadeType.ALL)
    @JoinColumn(name = "order_id") // foreign key in CartItem table
    private List<CartItem> items;

    private String address;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }
}
