package com.heartshelf.service;

import com.heartshelf.dto.request.UpdateProfileRequest;
import com.heartshelf.dto.response.UserProfileResponse;

public interface UserService {
    UserProfileResponse getProfile(String email);
    UserProfileResponse updateProfile(String email, UpdateProfileRequest request);
}
