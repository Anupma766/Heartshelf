package com.heartshelf.controller;

import com.heartshelf.dto.response.ApiResponse;
import com.heartshelf.dto.response.BookDetailResponse;
import com.heartshelf.dto.response.BookSummaryResponse;
import com.heartshelf.dto.response.PagedResponse;
import com.heartshelf.enums.Mood;
import com.heartshelf.enums.Trope;
import com.heartshelf.service.BookService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Book discovery endpoints — GET routes are public.
 *
 * GET /api/books               — search/filter with pagination
 * GET /api/books/featured      — trending books (homepage)
 * GET /api/books/{id}          — book detail with similar books
 * GET /api/books/trope/{trope} — books by trope
 * GET /api/books/mood/{mood}   — books by mood
 */
@RestController
@RequestMapping("/api/books")
@RequiredArgsConstructor
public class BookController {

    private final BookService bookService;

    @GetMapping
    public ResponseEntity<ApiResponse<PagedResponse<BookSummaryResponse>>> searchBooks(
            @RequestParam(required = false) String query,
            @RequestParam(required = false) Trope trope,
            @RequestParam(required = false) Mood mood,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size,
            @RequestParam(defaultValue = "reviewCount") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir
    ) {
        Sort sort = sortDir.equalsIgnoreCase("asc")
                ? Sort.by(sortBy).ascending()
                : Sort.by(sortBy).descending();

        PagedResponse<BookSummaryResponse> result =
                bookService.searchBooks(query, trope, mood, PageRequest.of(page, size, sort));

        return ResponseEntity.ok(ApiResponse.success(result));
    }

    @GetMapping("/featured")
    public ResponseEntity<ApiResponse<List<BookSummaryResponse>>> getFeatured() {
        return ResponseEntity.ok(ApiResponse.success(bookService.getFeaturedBooks()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<BookDetailResponse>> getBook(
            @PathVariable Long id,
            @AuthenticationPrincipal UserDetails userDetails
    ) {
        String email = userDetails != null ? userDetails.getUsername() : null;
        BookDetailResponse book = bookService.getBookById(id, email);
        return ResponseEntity.ok(ApiResponse.success(book));
    }

    @GetMapping("/trope/{trope}")
    public ResponseEntity<ApiResponse<PagedResponse<BookSummaryResponse>>> getByTrope(
            @PathVariable Trope trope,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size
    ) {
        PagedResponse<BookSummaryResponse> result =
                bookService.getBooksByTrope(trope, PageRequest.of(page, size));
        return ResponseEntity.ok(ApiResponse.success(result));
    }

    @GetMapping("/mood/{mood}")
    public ResponseEntity<ApiResponse<PagedResponse<BookSummaryResponse>>> getByMood(
            @PathVariable Mood mood,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size
    ) {
        PagedResponse<BookSummaryResponse> result =
                bookService.getBooksByMood(mood, PageRequest.of(page, size));
        return ResponseEntity.ok(ApiResponse.success(result));
    }
}
