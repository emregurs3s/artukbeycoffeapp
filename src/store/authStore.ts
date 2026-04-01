import { create } from 'zustand';
import { User } from '../types/auth';
import { secureStorage } from '../utils/secureStorage';

interface AuthState {
  user: User | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  isHydrated: boolean;

  setAuth: (user: User, accessToken: string, refreshToken: string) => Promise<void>;
  logout: () => Promise<void>;
  hydrate: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  accessToken: null,
  isAuthenticated: false,
  isHydrated: false,

  setAuth: async (user, accessToken, refreshToken) => {
    await secureStorage.setAccessToken(accessToken);
    await secureStorage.setRefreshToken(refreshToken);
    set({ user, accessToken, isAuthenticated: true });
  },

  logout: async () => {
    await secureStorage.clearAuthTokens();
    set({ user: null, accessToken: null, isAuthenticated: false });
  },

  hydrate: async () => {
    const token = await secureStorage.getAccessToken();
    if (token) {
      set({ accessToken: token, isAuthenticated: true });
    }
    set({ isHydrated: true });
  },
}));
