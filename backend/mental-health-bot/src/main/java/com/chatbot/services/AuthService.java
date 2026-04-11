package com.chatbot.services;

import com.chatbot.models.User;
import com.chatbot.repositories.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserRepository repo;
    private final PasswordEncoder encoder;

    public AuthService(UserRepository repo, PasswordEncoder encoder) {
        this.repo = repo;
        this.encoder = encoder;
    }

    public User register(User user) {
        user.setPassword(encoder.encode(user.getPassword()));
        return repo.save(user);
    }

    public User login(String username, String password) {

        User user = repo.findByUsername(username);

        if (user != null && encoder.matches(password, user.getPassword())) {
            return user;
        }

        throw new RuntimeException("Invalid credentials");
    }
}