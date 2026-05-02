import axios from 'axios';

// ─── Axios Instances ──────────────────────────────────────────────────────────

/**
 * DummyJSON — used for authentication only.
 * Base URL kept separate so auth errors never bleed into book requests.
 */
export const authClient = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 10_000,
  headers: { 'Content-Type': 'application/json' },
});

/**
 * Open Library — public, no auth required.
 */
export const openLibraryClient = axios.create({
  baseURL: 'https://openlibrary.org',
  timeout: 12_000,
});

// ─── Global Response Interceptor (shared error shape) ─────────────────────────

const handleError = (error: unknown) => {
  if (axios.isAxiosError(error)) {
    const message =
      error.response?.data?.message ??
      error.response?.data?.error ??
      error.message ??
      'An unexpected error occurred.';
    throw new Error(message);
  }
  throw error;
};

authClient.interceptors.response.use((r) => r, handleError);
openLibraryClient.interceptors.response.use((r) => r, handleError);