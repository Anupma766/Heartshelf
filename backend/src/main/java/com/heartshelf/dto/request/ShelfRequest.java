package com.heartshelf.dto.request;

import com.heartshelf.enums.ShelfCategory;
import jakarta.validation.constraints.*;
import lombok.Data;

public class ShelfRequest {

    @Data
    public static class AddBook {
        @NotNull(message = "Book ID is required")
        private Long bookId;

        @NotNull(message = "Category is required")
        private ShelfCategory category;
    }

    @Data
    public static class UpdateEntry {
        private ShelfCategory category;

        @Min(value = 1, message = "Rating must be at least 1")
        @Max(value = 5, message = "Rating cannot exceed 5")
        private Integer userRating;

        @Size(max = 2000, message = "Notes cannot exceed 2000 characters")
        private String userNotes;
    }
}
