import { apiClient } from './client';
import { LoginResponse, RegisterResponse } from '../types/auth';

export interface LoginDto {
  email: string;
  password: string;
}

export interface RegisterDto {
  name: string;
  email: string;
  phone: string;
  password: string;
}

const mockDelay = (ms = 1000) => new Promise((resolve) => setTimeout(resolve, ms));

export const authApi = {
  login: async (dto: LoginDto): Promise<LoginResponse> => {
    if (__DEV__) {
      await mockDelay();
      return {
        user: {
          id: '1',
          name: 'Demo User',
          email: dto.email,
          labCoins: 42,
          walletBalance: 150.0,
          role: 'user',
        },
        tokens: {
          accessToken: 'mock-access-token',
          refreshToken: 'mock-refresh-token',
        },
      };
    }
    const { data } = await apiClient.post<LoginResponse>('/auth/login', dto);
    return data;
  },

  register: async (dto: RegisterDto): Promise<RegisterResponse> => {
    if (__DEV__) {
      await mockDelay();
      return {
        user: {
          id: '2',
          name: dto.name,
          email: dto.email,
          phone: dto.phone,
          labCoins: 0,
          walletBalance: 0,
          role: 'user',
        },
        tokens: {
          accessToken: 'mock-access-token',
          refreshToken: 'mock-refresh-token',
        },
      };
    }
    const { data } = await apiClient.post<RegisterResponse>('/auth/register', dto);
    return data;
  },

  logout: async (): Promise<void> => {
    if (__DEV__) {
      await mockDelay(300);
      return;
    }
    await apiClient.post('/auth/logout');
  },

  refreshTokens: async (refreshToken: string) => {
    const { data } = await apiClient.post('/auth/refresh', { refreshToken });
    return data;
  },
};
