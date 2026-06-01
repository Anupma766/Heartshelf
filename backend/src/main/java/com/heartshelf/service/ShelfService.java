package com.heartshelf.service;

import com.heartshelf.dto.request.ShelfRequest;
import com.heartshelf.dto.response.ReadingStatsResponse;
import com.heartshelf.dto.response.ShelfEntryResponse;
import com.heartshelf.enums.ShelfCategory;

import java.util.List;

public interface ShelfService {
    ShelfEntryResponse addToShelf(String userEmail, ShelfRequest.AddBook request);
    ShelfEntryResponse updateShelfEntry(String userEmail, Long bookId, ShelfRequest.UpdateEntry request);
    void removeFromShelf(String userEmail, Long bookId);
    List<ShelfEntryResponse> getUserShelf(String userEmail);
    List<ShelfEntryResponse> getUserShelfByCategory(String userEmail, ShelfCategory category);
    ReadingStatsResponse getReadingStats(String userEmail);
}
