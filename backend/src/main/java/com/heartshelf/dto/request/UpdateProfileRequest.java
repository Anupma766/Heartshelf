package com.heartshelf.dto.request;

import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class UpdateProfileRequest {

    @Size(min = 2, max = 100, message = "Name must be between 2 and 100 characters")
    private String name;

    @Size(max = 500, message = "Bio cannot exceed 500 characters")
    private String bio;

    @Size(max = 500, message = "Avatar URL too long")
    private String avatarUrl;

    @Size(min = 8, max = 100, message = "Password must be at least 8 characters")
    private String currentPassword;

    @Size(min = 8, max = 100, message = "New password must be at least 8 characters")
    private String newPassword;
}
