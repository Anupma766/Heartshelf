package com.heartshelf.entity;

import com.heartshelf.enums.Mood;
import com.heartshelf.enums.Trope;
import jakarta.persistence.*;
import lombok.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * Book entity — the core content unit of HeartShelf.
 *
 * Each book is tagged with exactly one Trope and one Mood,
 * enabling the primary discovery mechanic of the platform.
 */
@Entity
@Table(name = "books", indexes = {
        @Index(name = "idx_book_trope", columnList = "trope"),
        @Index(name = "idx_book_mood", columnList = "mood"),
        @Index(name = "idx_book_title", columnList = "title")
})
@EntityListeners(AuditingEntityListener.class)
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Book {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 300)
    private String title;

    @Column(nullable = false, length = 200)
    private String author;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String description;

    @Column(name = "cover_url", length = 1000)
    private String coverUrl;

    @Column(name = "cover_color", length = 10)
    @Builder.Default
    private String coverColor = "#C2185B";

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private Trope trope;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private Mood mood;

    @Column(precision = 3, scale = 1)
    @Builder.Default
    private BigDecimal rating = BigDecimal.ZERO;

    @Column(name = "review_count")
    @Builder.Default
    private Integer reviewCount = 0;

    @Column(name = "publication_year")
    private Integer publicationYear;

    @Column(length = 100)
    private String publisher;

    @Column(length = 20)
    private String isbn;

    @Column(name = "page_count")
    private Integer pageCount;

    @OneToMany(mappedBy = "book", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<ShelfEntry> shelfEntries = new ArrayList<>();

    @CreatedDate
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @LastModifiedDate
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
}
