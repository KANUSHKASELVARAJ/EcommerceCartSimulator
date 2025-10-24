package com.example.ecom.service;

import com.example.ecom.entity.Product;
import com.example.ecom.repository.ProductRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductService {
    private final ProductRepository repo;

    public ProductService(ProductRepository repo) { this.repo = repo; }

    public List<Product> all() { return repo.findAll(); }
    public Product get(Long id) { return repo.findById(id).orElse(null); }
    public Product save(Product p) { return repo.save(p); }
    public List<Product> affordable(double budget) { return repo.findByPriceLessThanEqual(budget); }
}
