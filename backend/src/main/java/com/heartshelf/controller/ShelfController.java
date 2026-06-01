package com.heartshelf.controller;

import com.heartshelf.dto.request.ShelfRequest;
import com.heartshelf.dto.response.ApiResponse;
import com.heartshelf.dto.response.ReadingStatsResponse;
import com.heartshelf.dto.response.ShelfEntryResponse;
import com.heartshelf.enums.ShelfCategory;
import com.heartshelf.service.ShelfService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Personal shelf management — all routes require authentication.
 *
 * GET    /api/shelf              — full shelf
 * GET    /api/shelf?category=X  — shelf filtered by category
 * POST   /api/shelf              — add book to shelf
 * PATCH  /api/shelf/{bookId}     — update entry (move, rate, note)
 * DELETE /api/shelf/{bookId}     — remove from shelf
 * GET    /api/shelf/stats        — reading statistics
 */
@RestController
@RequestMapping("/api/shelf")
@RequiredArgsConstructor
public class ShelfController {

    private final ShelfService shelfService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<ShelfEntryResponse>>> getShelf(
            @RequestParam(required = false) ShelfCategory category,
            @AuthenticationPrincipal UserDetails userDetails
    ) {
        List<ShelfEntryResponse> entries = category != null
                ? shelfService.getUserShelfByCategory(userDetails.getUsername(), category)
                : shelfService.getUserShelf(userDetails.getUsername());

        return ResponseEntity.ok(ApiResponse.success(entries));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<ShelfEntryResponse>> addToShelf(
            @Valid @RequestBody ShelfRequest.AddBook request,
            @AuthenticationPrincipal UserDetails userDetails
    ) {
        ShelfEntryResponse entry = shelfService.addToShelf(userDetails.getUsername(), request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Book added to shelf", entry));
    }

    @PatchMapping("/{bookId}")
    public ResponseEntity<ApiResponse<ShelfEntryResponse>> updateEntry(
            @PathVariable Long bookId,
            @Valid @RequestBody ShelfRequest.UpdateEntry request,
            @AuthenticationPrincipal UserDetails userDetails
    ) {
        ShelfEntryResponse entry = shelfService.updateShelfEntry(
                userDetails.getUsername(), bookId, request);
        return ResponseEntity.ok(ApiResponse.success("Shelf entry updated", entry));
    }

    @DeleteMapping("/{bookId}")
    public ResponseEntity<ApiResponse<Void>> removeFromShelf(
            @PathVariable Long bookId,
            @AuthenticationPrincipal UserDetails userDetails
    ) {
        shelfService.removeFromShelf(userDetails.getUsername(), bookId);
        return ResponseEntity.ok(ApiResponse.success("Book removed from shelf", null));
    }

    @GetMapping("/stats")
    public ResponseEntity<ApiResponse<ReadingStatsResponse>> getStats(
            @AuthenticationPrincipal UserDetails userDetails
    ) {
        ReadingStatsResponse stats = shelfService.getReadingStats(userDetails.getUsername());
        return ResponseEntity.ok(ApiResponse.success(stats));
    }
}
