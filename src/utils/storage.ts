import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Thin, typed wrappers around AsyncStorage.
 * Handles JSON serialisation / deserialisation and swallows errors gracefully
 * so callers don't need try/catch for every read.
 *
 * For Zustand persistence use the `persist` middleware directly.
 * These helpers are for one-off reads/writes (e.g. onboarding flag, theme pref).
 */

export const storage = {
  /**
   * Serialises `value` to JSON and writes it to AsyncStorage.
   * Returns `true` on success, `false` on failure.
   */
  set: async <T>(key: string, value: T): Promise<boolean> => {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.warn(`[storage.set] Failed to write key "${key}"`, e);
      return false;
    }
  },

  /**
   * Reads and deserialises a value from AsyncStorage.
   * Returns `null` if the key doesn't exist or on any error.
   */
  get: async <T>(key: string): Promise<T | null> => {
    try {
      const raw = await AsyncStorage.getItem(key);
      if (raw === null) return null;
      return JSON.parse(raw) as T;
    } catch (e) {
      console.warn(`[storage.get] Failed to read key "${key}"`, e);
      return null;
    }
  },

  /**
   * Removes a key from AsyncStorage.
   */
  remove: async (key: string): Promise<void> => {
    try {
      await AsyncStorage.removeItem(key);
    } catch (e) {
      console.warn(`[storage.remove] Failed to remove key "${key}"`, e);
    }
  },

  /**
   * Checks whether a key exists in AsyncStorage.
   */
  has: async (key: string): Promise<boolean> => {
    try {
      return (await AsyncStorage.getItem(key)) !== null;
    } catch {
      return false;
    }
  },
};

// ─── App-level storage keys ───────────────────────────────────────────────────
// Centralise all AsyncStorage keys to prevent typo-bugs across the codebase.

export const STORAGE_KEYS = {
  THEME:          'theme-preference',
  AUTH:           'auth-storage',
  FAVORITES:      'favorites-storage',
  READING_LIST:   'reading-list-storage',
  ONBOARDING_DONE: 'onboarding-complete',
} as const;