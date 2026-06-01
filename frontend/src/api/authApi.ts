import apiClient from './apiClient';
import {
  ApiResponse,
  AuthTokenResponse,
  LoginRequest,
  RegisterRequest,
  UserProfile,
} from '@/types';

export const authApi = {
  register: (data: RegisterRequest) =>
    apiClient.post<ApiResponse<AuthTokenResponse>>('/auth/register', data),

  login: (data: LoginRequest) =>
    apiClient.post<ApiResponse<AuthTokenResponse>>('/auth/login', data),

  refresh: (refreshToken: string) =>
    apiClient.post<ApiResponse<AuthTokenResponse>>('/auth/refresh', { refreshToken }),

  getMe: () =>
    apiClient.get<ApiResponse<UserProfile>>('/users/me'),
};
