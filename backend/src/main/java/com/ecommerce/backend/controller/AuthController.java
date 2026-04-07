package com.ecommerce.backend.controller;

import com.ecommerce.backend.io.AuthenticationRequest;
import com.ecommerce.backend.io.AuthenticationResponse;
import com.ecommerce.backend.service.AppUserDetailsService;
import com.ecommerce.backend.util.JwtUtil;
import lombok.AllArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@AllArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    private  AuthenticationManager authenticationManager;
    private AppUserDetailsService userDetailsService;
    private JwtUtil jwtUtil;

    @PostMapping("/login")
    public AuthenticationResponse login(@RequestBody AuthenticationRequest request) {

        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()
                )
        );

        UserDetails userDetails =
                userDetailsService.loadUserByUsername(request.getEmail());

        String token = jwtUtil.generateToken(userDetails);

        return new AuthenticationResponse(request.getEmail(), token);
    }
}