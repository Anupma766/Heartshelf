package com.heartshelf.service.impl;

import com.heartshelf.enums.Trope;
import com.heartshelf.dto.request.ShelfRequest;
import com.heartshelf.dto.response.BookSummaryResponse;
import com.heartshelf.dto.response.ReadingStatsResponse;
import com.heartshelf.dto.response.ShelfEntryResponse;
import com.heartshelf.entity.Book;
import com.heartshelf.entity.ShelfEntry;
import com.heartshelf.entity.User;
import com.heartshelf.enums.ShelfCategory;
import com.heartshelf.exception.ResourceNotFoundException;
import com.heartshelf.repository.BookRepository;
import com.heartshelf.repository.ShelfEntryRepository;
import com.heartshelf.repository.UserRepository;
import com.heartshelf.service.ShelfService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class ShelfServiceImpl implements ShelfService {

    private final ShelfEntryRepository shelfEntryRepository;
    private final UserRepository userRepository;
    private final BookRepository bookRepository;

    @Override
    @Transactional
    public ShelfEntryResponse addToShelf(String userEmail, ShelfRequest.AddBook request) {
        User user = findUser(userEmail);
        Book book = bookRepository.findById(request.getBookId())
                .orElseThrow(() -> new ResourceNotFoundException("Book", request.getBookId()));

        // If already on shelf, update the category instead of throwing
        Optional<ShelfEntry> existing = shelfEntryRepository.findByUserIdAndBookId(user.getId(), book.getId());
        if (existing.isPresent()) {
            ShelfEntry entry = existing.get();
            entry.setCategory(request.getCategory());
            shelfEntryRepository.save(entry);
            log.info("Moved book {} to {} for user {}", book.getId(), request.getCategory(), userEmail);
            return toResponse(entry);
        }

        ShelfEntry entry = ShelfEntry.builder()
                .user(user)
                .book(book)
                .category(request.getCategory())
                .build();

        shelfEntryRepository.save(entry);
        log.info("Added book {} to shelf ({}) for user {}", book.getId(), request.getCategory(), userEmail);
        return toResponse(entry);
    }

    @Override
    @Transactional
    public ShelfEntryResponse updateShelfEntry(String userEmail, Long bookId, ShelfRequest.UpdateEntry request) {
        User user = findUser(userEmail);
        ShelfEntry entry = shelfEntryRepository.findByUserIdAndBookId(user.getId(), bookId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Shelf entry not found for book id: " + bookId));

        if (request.getCategory() != null) {
            entry.setCategory(request.getCategory());
        }
        if (request.getUserRating() != null) {
            entry.setUserRating(request.getUserRating());
        }
        if (request.getUserNotes() != null) {
            entry.setUserNotes(request.getUserNotes());
        }

        shelfEntryRepository.save(entry);
        return toResponse(entry);
    }

    @Override
    @Transactional
    public void removeFromShelf(String userEmail, Long bookId) {
        User user = findUser(userEmail);
        if (!shelfEntryRepository.existsByUserIdAndBookId(user.getId(), bookId)) {
            throw new ResourceNotFoundException("Book not found on shelf: " + bookId);
        }
        shelfEntryRepository.deleteByUserIdAndBookId(user.getId(), bookId);
        log.info("Removed book {} from shelf for user {}", bookId, userEmail);
    }

    @Override
    @Transactional(readOnly = true)
    public List<ShelfEntryResponse> getUserShelf(String userEmail) {
        User user = findUser(userEmail);
        return shelfEntryRepository.findByUserId(user.getId())
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<ShelfEntryResponse> getUserShelfByCategory(String userEmail, ShelfCategory category) {
        User user = findUser(userEmail);
        return shelfEntryRepository.findByUserIdAndCategory(user.getId(), category)
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public ReadingStatsResponse getReadingStats(String userEmail) {
        User user = findUser(userEmail);
        Long userId = user.getId();

        long totalSaved = shelfEntryRepository.countByUserId(userId);
        long totalFinished = shelfEntryRepository.countByUserIdAndCategory(userId, ShelfCategory.FINISHED);
        long currentlyReading = shelfEntryRepository.countByUserIdAndCategory(userId, ShelfCategory.CURRENTLY_READING);
        long wantToRead = shelfEntryRepository.countByUserIdAndCategory(userId, ShelfCategory.WANT_TO_READ);
        long favorites = shelfEntryRepository.countByUserIdAndCategory(userId, ShelfCategory.FAVORITES);

        // Trope breakdown
        List<Object[]> tropeRows = shelfEntryRepository.countByTropeForUser(userId);
        Map<String, Long> booksByTrope = new LinkedHashMap<>();
        String favoriteTrope = null;
        String favoriteTropeDisplayName = null;
        long maxTropeCount = 0;

        for (Object[] row : tropeRows) {
            Trope trope = (Trope) row[0];
            long count = ((Number) row[1]).longValue();
            booksByTrope.put(trope.name(), count);
            if (count > maxTropeCount) {
                maxTropeCount = count;
                favoriteTrope = trope.name();
                favoriteTropeDisplayName = trope.getDisplayName();
            }
        }

        // Category breakdown
        List<Object[]> categoryRows = shelfEntryRepository.countByCategoryForUser(userId);
        Map<String, Long> booksByCategory = new LinkedHashMap<>();
        for (Object[] row : categoryRows) {
            ShelfCategory cat = (ShelfCategory) row[0];
            long count = ((Number) row[1]).longValue();
            booksByCategory.put(cat.name(), count);
        }

        return ReadingStatsResponse.builder()
                .totalSaved(totalSaved)
                .totalFinished(totalFinished)
                .currentlyReading(currentlyReading)
                .wantToRead(wantToRead)
                .favorites(favorites)
                .favoriteTrope(favoriteTrope)
                .favoriteTropeDisplayName(favoriteTropeDisplayName)
                .booksByCategory(booksByCategory)
                .booksByTrope(booksByTrope)
                .build();
    }

    // ── Helpers ──────────────────────────────────────────────────────

    private User findUser(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + email));
    }

    private ShelfEntryResponse toResponse(ShelfEntry entry) {
        Book b = entry.getBook();
        return ShelfEntryResponse.builder()
                .entryId(entry.getId())
                .book(BookSummaryResponse.builder()
                        .id(b.getId())
                        .title(b.getTitle())
                        .author(b.getAuthor())
                        .coverUrl(b.getCoverUrl())
                        .coverColor(b.getCoverColor())
                        .trope(b.getTrope())
                        .mood(b.getMood())
                        .rating(b.getRating())
                        .reviewCount(b.getReviewCount())
                        .publicationYear(b.getPublicationYear())
                        .build())
                .category(entry.getCategory())
                .userRating(entry.getUserRating())
                .userNotes(entry.getUserNotes())
                .addedAt(entry.getAddedAt())
                .updatedAt(entry.getUpdatedAt())
                .build();
    }
}
