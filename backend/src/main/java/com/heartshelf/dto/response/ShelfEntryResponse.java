package com.heartshelf.dto.response;

import com.heartshelf.enums.ShelfCategory;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class ShelfEntryResponse {
    private Long entryId;
    private BookSummaryResponse book;
    private ShelfCategory category;
    private Integer userRating;
    private String userNotes;
    private LocalDateTime addedAt;
    private LocalDateTime updatedAt;
}
