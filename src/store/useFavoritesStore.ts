import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

// ─── Types ──────────────────────────────────────────────────────────────────

export interface Book {
  key: string;         // Open Library key e.g. "/works/OL45804W"
  title: string;
  author: string;
  cover_id?: number;
  first_publish_year?: number;
  subjects?: string[];
  description?: string;
}

interface FavoritesState {
  favorites: Book[];
  // Actions
  addFavorite: (book: Book) => void;
  removeFavorite: (key: string) => void;
  isFavorite: (key: string) => boolean;
  clearFavorites: () => void;
}

// ─── Store ───────────────────────────────────────────────────────────────────

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favorites: [],

      /**
       * Adds a book to favorites.
       * Guards against duplicate entries using the Open Library key.
       */
      addFavorite: (book: Book) =>
        set((state) => {
          if (state.favorites.some((b) => b.key === book.key)) return state;
          return { favorites: [...state.favorites, book] };
        }),

      /**
       * Removes a book from favorites by its Open Library key.
       */
      removeFavorite: (key: string) =>
        set((state) => ({
          favorites: state.favorites.filter((b) => b.key !== key),
        })),

      /**
       * Pure selector — returns true if a book is already in favorites.
       * Used by BookCard to toggle the heart icon without a selector hook.
       */
      isFavorite: (key: string) =>
        get().favorites.some((b) => b.key === key),

      clearFavorites: () => set({ favorites: [] }),
    }),
    {
      name: 'favorites-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);