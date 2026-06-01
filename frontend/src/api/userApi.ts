import apiClient from './apiClient';
import { ApiResponse, UserProfile } from '@/types';

export interface UpdateProfilePayload {
  name?: string;
  bio?: string;
  avatarUrl?: string;
  currentPassword?: string;
  newPassword?: string;
}

export const userApi = {
  getProfile: () =>
    apiClient.get<ApiResponse<UserProfile>>('/users/me'),

  updateProfile: (data: UpdateProfilePayload) =>
    apiClient.patch<ApiResponse<UserProfile>>('/users/me', data),
};
