package com.heartshelf.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class ReadingStatsResponse {
    private long totalSaved;
    private long totalFinished;
    private long currentlyReading;
    private long wantToRead;
    private long favorites;
    private String favoriteTrope;
    private String favoriteTropeDisplayName;
    private Map<String, Long> booksByCategory;
    private Map<String, Long> booksByTrope;
}
