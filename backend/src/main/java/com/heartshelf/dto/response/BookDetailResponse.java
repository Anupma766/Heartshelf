package com.heartshelf.dto.response;

import com.heartshelf.enums.Mood;
import com.heartshelf.enums.ShelfCategory;
import com.heartshelf.enums.Trope;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class BookDetailResponse {
    private Long id;
    private String title;
    private String author;
    private String description;
    private String coverUrl;
    private String coverColor;
    private Trope trope;
    private Mood mood;
    private BigDecimal rating;
    private Integer reviewCount;
    private Integer publicationYear;
    private String publisher;
    private String isbn;
    private Integer pageCount;
    private LocalDateTime createdAt;
    // Populated only when request is authenticated
    private ShelfCategory userShelfCategory;
    private List<BookSummaryResponse> similarBooks;
}
