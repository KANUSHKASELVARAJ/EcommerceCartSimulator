package com.example.ecom.controller;

import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.ecom.entity.User;
import com.example.ecom.repository.UserRepository;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5500") // change port if using a different local frontend
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    // ✅ Register endpoint
    @PostMapping("/register")
    public ResponseEntity<Map<String, Object>> registerUser(@RequestBody User user) {
        Map<String, Object> response = new HashMap<>();
        try {
            // Check if username already exists
            if (userRepository.findByUsername(user.getUsername()) != null) {
                response.put("success", false);
                response.put("message", "Username already exists!");
                return ResponseEntity.badRequest().body(response);
            }

            // Save new user
            userRepository.save(user);

            response.put("success", true);
            response.put("message", "Registration successful!");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Registration failed: " + e.getMessage());
            return ResponseEntity.status(500).body(response);
        }
    }

    // ✅ Login endpoint
    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> loginUser(@RequestBody User user) {
        Map<String, Object> response = new HashMap<>();

        User existingUser = userRepository.findByUsername(user.getUsername());

        if (existingUser == null) {
            response.put("success", false);
            response.put("message", "User not found!");
            return ResponseEntity.status(404).body(response);
        }

        if (!existingUser.getPassword().equals(user.getPassword())) {
            response.put("success", false);
            response.put("message", "Incorrect password!");
            return ResponseEntity.status(401).body(response);
        }

        response.put("success", true);
        response.put("username", existingUser.getUsername());
        response.put("message", "Login successful!");
        return ResponseEntity.ok(response);
    }
}
