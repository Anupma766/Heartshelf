package com.heartshelf.repository;

import com.heartshelf.entity.ShelfEntry;
import com.heartshelf.enums.ShelfCategory;
import com.heartshelf.enums.Trope;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@Repository
public interface ShelfEntryRepository extends JpaRepository<ShelfEntry, Long> {

    List<ShelfEntry> findByUserId(Long userId);

    List<ShelfEntry> findByUserIdAndCategory(Long userId, ShelfCategory category);

    Optional<ShelfEntry> findByUserIdAndBookId(Long userId, Long bookId);

    boolean existsByUserIdAndBookId(Long userId, Long bookId);

    long countByUserId(Long userId);

    long countByUserIdAndCategory(Long userId, ShelfCategory category);

    /**
     * Returns trope → count mapping for all books on a user's shelf.
     * Used to derive the user's "favorite trope" statistic.
     */
    @Query("""
            SELECT se.book.trope AS trope, COUNT(se) AS cnt
            FROM ShelfEntry se
            WHERE se.user.id = :userId
            GROUP BY se.book.trope
            ORDER BY cnt DESC
            """)
    List<Object[]> countByTropeForUser(@Param("userId") Long userId);

    /**
     * Counts entries grouped by category for a given user (for stats dashboard).
     */
    @Query("""
            SELECT se.category AS category, COUNT(se) AS cnt
            FROM ShelfEntry se
            WHERE se.user.id = :userId
            GROUP BY se.category
            """)
    List<Object[]> countByCategoryForUser(@Param("userId") Long userId);

    void deleteByUserIdAndBookId(Long userId, Long bookId);
}
