package com.heartshelf.service.impl;

import com.heartshelf.dto.response.BookDetailResponse;
import com.heartshelf.dto.response.BookSummaryResponse;
import com.heartshelf.dto.response.PagedResponse;
import com.heartshelf.entity.Book;
import com.heartshelf.enums.Mood;
import com.heartshelf.enums.ShelfCategory;
import com.heartshelf.enums.Trope;
import com.heartshelf.exception.ResourceNotFoundException;
import com.heartshelf.repository.BookRepository;
import com.heartshelf.repository.ShelfEntryRepository;
import com.heartshelf.repository.UserRepository;
import com.heartshelf.service.BookService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class BookServiceImpl implements BookService {

    private final BookRepository bookRepository;
    private final ShelfEntryRepository shelfEntryRepository;
    private final UserRepository userRepository;

    @Override
    public PagedResponse<BookSummaryResponse> searchBooks(
            String query, Trope trope, Mood mood, Pageable pageable) {

        String normalizedQuery = StringUtils.hasText(query) ? query.trim() : null;
        Page<Book> page = bookRepository.search(normalizedQuery, trope, mood, pageable);
        Page<BookSummaryResponse> mapped = page.map(this::toSummary);
        return PagedResponse.of(mapped);
    }

    @Override
    public BookDetailResponse getBookById(Long id, String currentUserEmail) {
        Book book = bookRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Book", id));

        // Determine if this user has the book on their shelf
        ShelfCategory userCategory = null;
        if (StringUtils.hasText(currentUserEmail)) {
            userCategory = userRepository.findByEmail(currentUserEmail)
                    .flatMap(user -> shelfEntryRepository.findByUserIdAndBookId(user.getId(), id))
                    .map(entry -> entry.getCategory())
                    .orElse(null);
        }

        // Fetch similar books (same trope or mood, limit 6)
        List<BookSummaryResponse> similar = bookRepository
                .findSimilar(id, book.getTrope(), book.getMood(), PageRequest.of(0, 6))
                .stream()
                .map(this::toSummary)
                .collect(Collectors.toList());

        return BookDetailResponse.builder()
                .id(book.getId())
                .title(book.getTitle())
                .author(book.getAuthor())
                .description(book.getDescription())
                .coverUrl(book.getCoverUrl())
                .coverColor(book.getCoverColor())
                .trope(book.getTrope())
                .mood(book.getMood())
                .rating(book.getRating())
                .reviewCount(book.getReviewCount())
                .publicationYear(book.getPublicationYear())
                .publisher(book.getPublisher())
                .isbn(book.getIsbn())
                .pageCount(book.getPageCount())
                .createdAt(book.getCreatedAt())
                .userShelfCategory(userCategory)
                .similarBooks(similar)
                .build();
    }

    @Override
    public List<BookSummaryResponse> getFeaturedBooks() {
        return bookRepository.findTop8ByOrderByReviewCountDesc()
                .stream()
                .map(this::toSummary)
                .collect(Collectors.toList());
    }

    @Override
    public PagedResponse<BookSummaryResponse> getBooksByTrope(Trope trope, Pageable pageable) {
        Page<Book> page = bookRepository.findByTrope(trope, pageable);
        return PagedResponse.of(page.map(this::toSummary));
    }

    @Override
    public PagedResponse<BookSummaryResponse> getBooksByMood(Mood mood, Pageable pageable) {
        Page<Book> page = bookRepository.findByMood(mood, pageable);
        return PagedResponse.of(page.map(this::toSummary));
    }

    // ── Mappers ──────────────────────────────────────────────────────

    private BookSummaryResponse toSummary(Book book) {
        return BookSummaryResponse.builder()
                .id(book.getId())
                .title(book.getTitle())
                .author(book.getAuthor())
                .coverUrl(book.getCoverUrl())
                .coverColor(book.getCoverColor())
                .trope(book.getTrope())
                .mood(book.getMood())
                .rating(book.getRating())
                .reviewCount(book.getReviewCount())
                .publicationYear(book.getPublicationYear())
                .build();
    }
}
