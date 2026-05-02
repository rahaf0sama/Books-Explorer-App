// ─── Barrel Export ────────────────────────────────────────────────────────────
// Import all stores from a single entry point for cleaner consumer imports.
// e.g.: import { useAuthStore, useFavoritesStore } from '@/store';

export { useAuthStore } from './useAuthStore';
export type { User } from './useAuthStore';

export { useFavoritesStore } from './useFavoritesStore';
export type { Book } from './useFavoritesStore';

export { useReadingStore } from './useReadingStore';
export type { ReadingEntry, ReadingStatus } from './useReadingStore';