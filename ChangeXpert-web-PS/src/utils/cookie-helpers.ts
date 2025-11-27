// src/utils/cookie-helpers.ts
import CookieService from '@/utils/cookies';

// Helper functions to ensure proper return types for auth service
export const cookieHelpers = {
  getAccessToken: (): string | null => {
    const token = CookieService.getAccessToken();
    return token || null;
  },
  
  getRefreshToken: (): string | null => {
    const token = CookieService.getRefreshToken();
    return token || null;
  },
  
  setAccessToken: (token: string): void => {
    CookieService.setAccessToken(token);
  },
  
  setRefreshToken: (token: string): void => {
    CookieService.setRefreshToken(token);
  },
  
  removeTokens: (): void => {
    CookieService.removeTokens();
  }
};