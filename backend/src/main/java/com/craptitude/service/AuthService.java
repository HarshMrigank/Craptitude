package com.craptitude.service;
import com.craptitude.dto.request.LoginRequest;
import com.craptitude.dto.request.RegisterRequest;
import com.craptitude.dto.response.AuthResponse;
import com.craptitude.entity.User;
import com.craptitude.exception.BadRequestException;
import com.craptitude.repository.UserRepository;
import com.craptitude.security.JwtTokenProvider;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
    @Autowired private UserRepository userRepository;
    @Autowired private PasswordEncoder passwordEncoder;
    @Autowired private AuthenticationManager authenticationManager;
    @Autowired private JwtTokenProvider tokenProvider;

    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new BadRequestException("Username is already taken!");
        }
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("Email is already in use!");
        }
        User user = new User();
        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        userRepository.save(user);

        return authenticateAndGenerateToken(request.getUsername(), request.getPassword());
    }

    public AuthResponse login(LoginRequest request) {
        return authenticateAndGenerateToken(request.getUsername(), request.getPassword());
    }

    private AuthResponse authenticateAndGenerateToken(String username, String password) {
        Authentication auth = authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(username, password));
        String jwt = tokenProvider.generateToken(auth);
        User user = userRepository.findByUsername(username).orElseThrow();
        return new AuthResponse(jwt, user.getId(), user.getUsername(), user.getEmail());
    }
}