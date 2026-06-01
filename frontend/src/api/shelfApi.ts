import apiClient from './apiClient';
import {
  AddToShelfRequest,
  ApiResponse,
  ReadingStats,
  ShelfCategory,
  ShelfEntry,
  UpdateShelfEntryRequest,
} from '@/types';

export const shelfApi = {
  getShelf: (category?: ShelfCategory) => {
    const params = category ? `?category=${category}` : '';
    return apiClient.get<ApiResponse<ShelfEntry[]>>(`/shelf${params}`);
  },

  addBook: (data: AddToShelfRequest) =>
    apiClient.post<ApiResponse<ShelfEntry>>('/shelf', data),

  updateEntry: (bookId: number, data: UpdateShelfEntryRequest) =>
    apiClient.patch<ApiResponse<ShelfEntry>>(`/shelf/${bookId}`, data),

  removeBook: (bookId: number) =>
    apiClient.delete<ApiResponse<null>>(`/shelf/${bookId}`),

  getStats: () =>
    apiClient.get<ApiResponse<ReadingStats>>('/shelf/stats'),
};
