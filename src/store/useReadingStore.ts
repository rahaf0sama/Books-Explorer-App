import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Book } from './useFavoritesStore';

// ─── Types ──────────────────────────────────────────────────────────────────

export type ReadingStatus = 'want-to-read' | 'reading' | 'finished';

export interface ReadingEntry extends Book {
  status: ReadingStatus;
  addedAt: string;      // ISO date string for sorting
}

interface ReadingState {
  readingList: ReadingEntry[];
  // Actions
  addToList: (book: Book, status?: ReadingStatus) => void;
  removeFromList: (key: string) => void;
  updateStatus: (key: string, status: ReadingStatus) => void;
  isInList: (key: string) => boolean;
  getStatus: (key: string) => ReadingStatus | null;
}

// ─── Store ───────────────────────────────────────────────────────────────────

export const useReadingStore = create<ReadingState>()(
  persist(
    (set, get) => ({
      readingList: [],

      /**
       * Adds a book to the reading list with a default status of 'want-to-read'.
       * Prevents duplicates — call updateStatus instead to change status.
       */
      addToList: (book: Book, status: ReadingStatus = 'want-to-read') =>
        set((state) => {
          if (state.readingList.some((b) => b.key === book.key)) return state;
          const entry: ReadingEntry = {
            ...book,
            status,
            addedAt: new Date().toISOString(),
          };
          return { readingList: [...state.readingList, entry] };
        }),

      removeFromList: (key: string) =>
        set((state) => ({
          readingList: state.readingList.filter((b) => b.key !== key),
        })),

      /**
       * Updates the reading status of an existing entry in-place.
       * Used by the status picker in ReadingListScreen.
       */
      updateStatus: (key: string, status: ReadingStatus) =>
        set((state) => ({
          readingList: state.readingList.map((b) =>
            b.key === key ? { ...b, status } : b
          ),
        })),

      isInList: (key: string) =>
        get().readingList.some((b) => b.key === key),

      getStatus: (key: string) =>
        get().readingList.find((b) => b.key === key)?.status ?? null,
    }),
    {
      name: 'reading-list-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);