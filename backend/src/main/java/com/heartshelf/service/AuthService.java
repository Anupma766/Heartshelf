package com.heartshelf.service;

import com.heartshelf.dto.request.AuthRequest;
import com.heartshelf.dto.response.AuthTokenResponse;

public interface AuthService {
    AuthTokenResponse register(AuthRequest.Register request);
    AuthTokenResponse login(AuthRequest.Login request);
    AuthTokenResponse refreshToken(String refreshToken);
}
