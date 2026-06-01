package com.heartshelf.service;

import com.heartshelf.dto.response.BookDetailResponse;
import com.heartshelf.dto.response.BookSummaryResponse;
import com.heartshelf.dto.response.PagedResponse;
import com.heartshelf.enums.Mood;
import com.heartshelf.enums.Trope;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface BookService {
    PagedResponse<BookSummaryResponse> searchBooks(String query, Trope trope, Mood mood, Pageable pageable);
    BookDetailResponse getBookById(Long id, String currentUserEmail);
    List<BookSummaryResponse> getFeaturedBooks();
    PagedResponse<BookSummaryResponse> getBooksByTrope(Trope trope, Pageable pageable);
    PagedResponse<BookSummaryResponse> getBooksByMood(Mood mood, Pageable pageable);
}
