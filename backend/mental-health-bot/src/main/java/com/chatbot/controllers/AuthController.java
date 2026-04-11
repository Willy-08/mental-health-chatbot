package com.chatbot.controllers;

import com.chatbot.models.User;
import com.chatbot.services.AuthService;
import com.chatbot.security.JwtUtil;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService service;
    private final JwtUtil jwtUtil;

    public AuthController(AuthService service, JwtUtil jwtUtil) {
        this.service = service;
        this.jwtUtil = jwtUtil;
    }

    @PostMapping("/register")
    public User register(@RequestBody User user) {
        return service.register(user);
    }

    @PostMapping("/login")
    public Map<String, String> login(@RequestBody User user) {

        User dbUser = service.login(user.getUsername(), user.getPassword());

        String token = jwtUtil.generateToken(dbUser.getUsername());

        return Map.of("token", token);
    }
}