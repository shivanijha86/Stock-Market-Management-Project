package com.stockmarket.backend.controller;

import com.stockmarket.backend.model.User;
import com.stockmarket.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @PostMapping("/api/login")
    public User login(@RequestBody User loginRequest) {
        List<User> users = userRepository.findAll();

        for (User user : users) {
            if (user.getEmail().equals(loginRequest.getEmail())) {
                if (passwordEncoder.matches(loginRequest.getPassword(), user.getPassword())) {
                    return user;
                }
            }
        }

        return null;
    }
}
