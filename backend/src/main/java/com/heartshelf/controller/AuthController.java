package com.heartshelf.controller;

import com.heartshelf.dto.request.AuthRequest;
import com.heartshelf.dto.response.ApiResponse;
import com.heartshelf.dto.response.AuthTokenResponse;
import com.heartshelf.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * Authentication endpoints — all public (no JWT required).
 *
 * POST /api/auth/register   — create account + get tokens
 * POST /api/auth/login      — authenticate + get tokens
 * POST /api/auth/refresh    — exchange refresh token for new access token
 */
@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<ApiResponse<AuthTokenResponse>> register(
            @Valid @RequestBody AuthRequest.Register request) {
        AuthTokenResponse tokens = authService.register(request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Account created successfully", tokens));
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<AuthTokenResponse>> login(
            @Valid @RequestBody AuthRequest.Login request) {
        AuthTokenResponse tokens = authService.login(request);
        return ResponseEntity.ok(ApiResponse.success("Login successful", tokens));
    }

    @PostMapping("/refresh")
    public ResponseEntity<ApiResponse<AuthTokenResponse>> refresh(
            @Valid @RequestBody AuthRequest.RefreshToken request) {
        AuthTokenResponse tokens = authService.refreshToken(request.getRefreshToken());
        return ResponseEntity.ok(ApiResponse.success("Token refreshed", tokens));
    }
}
