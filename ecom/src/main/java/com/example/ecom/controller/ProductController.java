package com.example.ecom.controller;

import com.example.ecom.entity.Product;
import com.example.ecom.service.ProductService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "*")
public class ProductController {

    private final ProductService svc;

    public ProductController(ProductService svc) {
        this.svc = svc;
    }

    @GetMapping
    public List<Product> all() {
        return svc.all();
    }

    @GetMapping("/{id}")
    public Product get(@PathVariable Long id) {
        return svc.get(id);
    }

    @PostMapping
    public Product create(@RequestBody Product p) {
        return svc.save(p);
    }

    @GetMapping("/affordable")
    public List<Product> affordable(@RequestParam double budget) {
        return svc.affordable(budget);
    }
}
