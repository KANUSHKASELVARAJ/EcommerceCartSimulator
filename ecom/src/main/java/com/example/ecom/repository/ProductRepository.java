package com.example.ecom.repository;

import com.example.ecom.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ProductRepository extends JpaRepository<Product, Long> {
    List<Product> findByPriceLessThanEqual(double price);
    List<Product> findByCategory(String category);
}

