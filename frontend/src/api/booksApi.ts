import apiClient from './apiClient';
import {
  ApiResponse,
  BookDetail,
  BookSummary,
  BookFilters,
  Mood,
  PagedResponse,
  Trope,
} from '@/types';

export const booksApi = {
  search: (filters: Partial<BookFilters>) => {
    const params = new URLSearchParams();
    if (filters.query)  params.set('query', filters.query);
    if (filters.trope)  params.set('trope', filters.trope);
    if (filters.mood)   params.set('mood', filters.mood);
    if (filters.page !== undefined) params.set('page', String(filters.page));
    if (filters.size !== undefined) params.set('size', String(filters.size));
    return apiClient.get<ApiResponse<PagedResponse<BookSummary>>>(`/books?${params}`);
  },

  getById: (id: number) =>
    apiClient.get<ApiResponse<BookDetail>>(`/books/${id}`),

  getFeatured: () =>
    apiClient.get<ApiResponse<BookSummary[]>>('/books/featured'),

  getByTrope: (trope: Trope, page = 0, size = 12) =>
    apiClient.get<ApiResponse<PagedResponse<BookSummary>>>(
      `/books/trope/${trope}?page=${page}&size=${size}`
    ),

  getByMood: (mood: Mood, page = 0, size = 12) =>
    apiClient.get<ApiResponse<PagedResponse<BookSummary>>>(
      `/books/mood/${mood}?page=${page}&size=${size}`
    ),
};
