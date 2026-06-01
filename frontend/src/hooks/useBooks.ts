import { useCallback, useEffect, useState } from 'react';
import { booksApi } from '@/api/booksApi';
import { shelfApi } from '@/api/shelfApi';
import type {
  BookDetail,
  BookFilters,
  BookSummary,
  PagedResponse,
  ReadingStats,
  ShelfEntry,
} from '@/types';
import { useToast } from '@/context/ToastContext';

// ── useBooks ─────────────────────────────────────────────────

export function useBooks(initialFilters: Partial<BookFilters> = {}) {
  const [data, setData] = useState<PagedResponse<BookSummary> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState<string | null>(null);
  const [filters, setFilters] = useState<Partial<BookFilters>>({
    page: 0, size: 12, ...initialFilters,
  });

  const fetch = useCallback(async (f: Partial<BookFilters>) => {
    setLoading(true);
    setError(null);
    try {
      const { data: res } = await booksApi.search(f);
      setData(res.data);
    } catch {
      setError('Failed to load books. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetch(filters); }, [filters]);

  const updateFilters = useCallback((updates: Partial<BookFilters>) => {
    setFilters((prev) => ({ ...prev, ...updates, page: 0 }));
  }, []);

  const goToPage = useCallback((page: number) => {
    setFilters((prev) => ({ ...prev, page }));
  }, []);

  return { data, loading, error, filters, updateFilters, goToPage };
}

// ── useBookDetail ─────────────────────────────────────────────

export function useBookDetail(id: number) {
  const [book, setBook]   = useState<BookDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    booksApi.getById(id)
      .then(({ data }) => setBook(data.data))
      .catch(() => setError('Book not found.'))
      .finally(() => setLoading(false));
  }, [id]);

  return { book, loading, error };
}

// ── useFeaturedBooks ──────────────────────────────────────────

export function useFeaturedBooks() {
  const [books, setBooks]     = useState<BookSummary[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    booksApi.getFeatured()
      .then(({ data }) => setBooks(data.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return { books, loading };
}

// ── useShelf ─────────────────────────────────────────────────

export function useShelf() {
  const [entries, setEntries] = useState<ShelfEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await shelfApi.getShelf();
      setEntries(data.data);
    } catch {
      showToast('Failed to load shelf.', 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => { load(); }, [load]);

  return { entries, loading, reload: load };
}

// ── useReadingStats ───────────────────────────────────────────

export function useReadingStats() {
  const [stats, setStats]     = useState<ReadingStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    shelfApi.getStats()
      .then(({ data }) => setStats(data.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return { stats, loading };
}
