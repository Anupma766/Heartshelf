package com.heartshelf.entity;

import com.heartshelf.enums.ShelfCategory;
import jakarta.persistence.*;
import lombok.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;

/**
 * ShelfEntry — maps a User to a Book with a specific shelf category.
 *
 * Uses a composite unique constraint to prevent duplicate entries
 * for the same user-book pair. Category can be changed (moved between shelves).
 */
@Entity
@Table(name = "shelf_entries",
        uniqueConstraints = @UniqueConstraint(
                name = "uk_user_book",
                columnNames = {"user_id", "book_id"}
        ),
        indexes = {
                @Index(name = "idx_shelf_user", columnList = "user_id"),
                @Index(name = "idx_shelf_category", columnList = "category")
        }
)
@EntityListeners(AuditingEntityListener.class)
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class ShelfEntry {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "book_id", nullable = false)
    private Book book;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private ShelfCategory category;

    @Column(name = "user_rating")
    private Integer userRating; // 1-5 stars

    @Column(name = "user_notes", columnDefinition = "TEXT")
    private String userNotes;

    @CreatedDate
    @Column(name = "added_at", nullable = false, updatable = false)
    private LocalDateTime addedAt;

    @LastModifiedDate
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
}
