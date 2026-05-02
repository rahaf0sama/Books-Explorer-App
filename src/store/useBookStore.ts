import { create } from 'zustand';
import { fetchTrending, fetchNewReleases, fetchPopular } from '@/services/bookService';
import { Book } from './useFavoritesStore';

interface BookState {
  trending:           Book[];
  newReleases:        Book[];
  popular:            Book[];
  selectedBook:       Book | null;   
  isTrendingLoading:  boolean;
  isNewLoading:       boolean;
  isPopularLoading:   boolean;
  isRefreshing:       boolean;
  // Actions
  setSelectedBook: (book: Book) => void;
  fetchAll:        () => Promise<void>;
  refreshAll:      () => Promise<void>;
}

export const useBookStore = create<BookState>((set) => ({
  trending:           [],
  newReleases:        [],
  popular:            [],
  selectedBook:       null,
  isTrendingLoading:  false,
  isNewLoading:       false,
  isPopularLoading:   false,
  isRefreshing:       false,

  /**
 
   */
  setSelectedBook: (book: Book) => set({ selectedBook: book }),

  fetchAll: async () => {
    set({
      isTrendingLoading: true,
      isNewLoading:      true,
      isPopularLoading:  true,
    });

    const [trendingRes, newRes, popularRes] = await Promise.allSettled([
      fetchTrending(),
      fetchNewReleases(),
      fetchPopular(),
    ]);

    set({
      trending:          trendingRes.status === 'fulfilled' ? trendingRes.value : [],
      newReleases:       newRes.status      === 'fulfilled' ? newRes.value      : [],
      popular:           popularRes.status  === 'fulfilled' ? popularRes.value  : [],
      isTrendingLoading: false,
      isNewLoading:      false,
      isPopularLoading:  false,
    });
  },

  refreshAll: async () => {
    set({ isRefreshing: true });
    const [trendingRes, newRes, popularRes] = await Promise.allSettled([
      fetchTrending(),
      fetchNewReleases(),
      fetchPopular(),
    ]);
    set({
      trending:     trendingRes.status === 'fulfilled' ? trendingRes.value : [],
      newReleases:  newRes.status      === 'fulfilled' ? newRes.value      : [],
      popular:      popularRes.status  === 'fulfilled' ? popularRes.value  : [],
      isRefreshing: false,
    });
  },
}));