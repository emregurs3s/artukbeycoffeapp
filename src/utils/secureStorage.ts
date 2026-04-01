import * as SecureStore from 'expo-secure-store';

const KEYS = {
  ACCESS_TOKEN: 'access_token',
  REFRESH_TOKEN: 'refresh_token',
  ONBOARDING_DONE: 'onboarding_done',
} as const;

export const secureStorage = {
  getAccessToken: () => SecureStore.getItemAsync(KEYS.ACCESS_TOKEN),
  setAccessToken: (token: string) => SecureStore.setItemAsync(KEYS.ACCESS_TOKEN, token),
  deleteAccessToken: () => SecureStore.deleteItemAsync(KEYS.ACCESS_TOKEN),

  getRefreshToken: () => SecureStore.getItemAsync(KEYS.REFRESH_TOKEN),
  setRefreshToken: (token: string) => SecureStore.setItemAsync(KEYS.REFRESH_TOKEN, token),
  deleteRefreshToken: () => SecureStore.deleteItemAsync(KEYS.REFRESH_TOKEN),

  isOnboardingDone: async () => {
    const val = await SecureStore.getItemAsync(KEYS.ONBOARDING_DONE);
    return val === 'true';
  },
  setOnboardingDone: () => SecureStore.setItemAsync(KEYS.ONBOARDING_DONE, 'true'),

  clearAuthTokens: async () => {
    await SecureStore.deleteItemAsync(KEYS.ACCESS_TOKEN);
    await SecureStore.deleteItemAsync(KEYS.REFRESH_TOKEN);
  },
};
