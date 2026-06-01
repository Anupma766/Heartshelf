package com.heartshelf.dto.response;

import com.heartshelf.enums.Mood;
import com.heartshelf.enums.Trope;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class BookSummaryResponse {
    private Long id;
    private String title;
    private String author;
    private String coverUrl;
    private String coverColor;
    private Trope trope;
    private Mood mood;
    private BigDecimal rating;
    private Integer reviewCount;
    private Integer publicationYear;
}
