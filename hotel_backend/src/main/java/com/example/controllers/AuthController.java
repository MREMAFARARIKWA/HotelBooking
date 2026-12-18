package com.example.controllers;
import com.example.dtos.*;
import com.example.services.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {
    @Autowired private AuthService authService;

    @PostMapping("/register")
    public Map<String,Object> register(@RequestBody RegistrationRequest req){ return authService.register(req); }

    @PostMapping("/login")
    public Map<String,Object> login(@RequestBody LoginRequest req){ return authService.login(req); }
}
