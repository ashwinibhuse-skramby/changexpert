// src/utils/cookies.ts
import { Cookies } from 'react-cookie';

const cookies = new Cookies();

const COOKIE_OPTIONS = {
  path: '/',
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict' as const,
};

const ACCESS_TOKEN_KEY = 'accessToken';
const REFRESH_TOKEN_KEY = 'refreshToken';
const CUSTOMER_TYPE_KEY = 'customerType';

const CookieService = {
  // Access Token methods
  setAccessToken: (token: string) => {
    cookies.set(ACCESS_TOKEN_KEY, token, {
      ...COOKIE_OPTIONS,
      maxAge: 7 * 24 * 60 * 60, // 7 days
    });
  },

  getAccessToken: (): string | undefined => {
    return cookies.get(ACCESS_TOKEN_KEY);
  },

  removeAccessToken: () => {
    cookies.remove(ACCESS_TOKEN_KEY, { path: '/' });
  },

  // Refresh Token methods
  setRefreshToken: (token: string) => {
    cookies.set(REFRESH_TOKEN_KEY, token, {
      ...COOKIE_OPTIONS,
      maxAge: 30 * 24 * 60 * 60, // 30 days
    });
  },

  getRefreshToken: (): string | undefined => {
    return cookies.get(REFRESH_TOKEN_KEY);
  },

  removeRefreshToken: () => {
    cookies.remove(REFRESH_TOKEN_KEY, { path: '/' });
  },

  // Customer Type methods (legacy)
  setCustomerType: (customerType: string) => {
    cookies.set(CUSTOMER_TYPE_KEY, customerType, {
      ...COOKIE_OPTIONS,
      maxAge: 30 * 24 * 60 * 60, // 30 days
    });
  },

  getCustomerType: (): string | undefined => {
    return cookies.get(CUSTOMER_TYPE_KEY);
  },

  removeCustomerType: () => {
    cookies.remove(CUSTOMER_TYPE_KEY, { path: '/' });
  },

  // Remove all tokens
  removeTokens: () => {
    cookies.remove(ACCESS_TOKEN_KEY, { path: '/' });
    cookies.remove(REFRESH_TOKEN_KEY, { path: '/' });
    cookies.remove(CUSTOMER_TYPE_KEY, { path: '/' });
  },

  // Check if tokens exist
  hasTokens: (): boolean => {
    return !!(cookies.get(ACCESS_TOKEN_KEY) || cookies.get(REFRESH_TOKEN_KEY));
  },

  // Get all auth-related cookies
  getAllAuthCookies: () => {
    return {
      accessToken: cookies.get(ACCESS_TOKEN_KEY),
      refreshToken: cookies.get(REFRESH_TOKEN_KEY),
      customerType: cookies.get(CUSTOMER_TYPE_KEY),
    };
  },
};

export default CookieService;