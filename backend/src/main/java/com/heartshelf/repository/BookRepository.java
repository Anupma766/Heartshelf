package com.heartshelf.repository;

import com.heartshelf.entity.Book;
import com.heartshelf.enums.Mood;
import com.heartshelf.enums.Trope;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BookRepository extends JpaRepository<Book, Long> {

    /**
     * Full-text search across title and author with optional trope and mood filters.
     * All parameters are optional — null values are ignored in the WHERE clause.
     */
    @Query("""
            SELECT b FROM Book b
            WHERE (:query IS NULL OR LOWER(b.title) LIKE LOWER(CONCAT('%', :query, '%'))
                   OR LOWER(b.author) LIKE LOWER(CONCAT('%', :query, '%')))
              AND (:trope IS NULL OR b.trope = :trope)
              AND (:mood IS NULL OR b.mood = :mood)
            ORDER BY b.reviewCount DESC
            """)
    Page<Book> search(
            @Param("query") String query,
            @Param("trope") Trope trope,
            @Param("mood") Mood mood,
            Pageable pageable
    );

    Page<Book> findByTrope(Trope trope, Pageable pageable);

    Page<Book> findByMood(Mood mood, Pageable pageable);

    List<Book> findTop8ByOrderByReviewCountDesc();

    /**
     * Fetch books similar to a given book (same trope OR same mood, excluding itself).
     */
    @Query("""
            SELECT b FROM Book b
            WHERE b.id != :bookId
              AND (b.trope = :trope OR b.mood = :mood)
            ORDER BY b.reviewCount DESC
            """)
    List<Book> findSimilar(
            @Param("bookId") Long bookId,
            @Param("trope") Trope trope,
            @Param("mood") Mood mood,
            Pageable pageable
    );
}
