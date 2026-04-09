package com.chatbot.controller;

import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin
@RequestMapping("/api/chat")
public class ChatController {

    @PostMapping("/message")
    public String chatResponse(@RequestBody String message){
        // Simple static response for demo
        return "You said: " + message + ". Stay positive!";
    }
}