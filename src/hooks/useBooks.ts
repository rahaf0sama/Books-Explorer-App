import { useEffect } from 'react';
import { useBookStore } from '@/store/useBookStore';

/**
 * Convenience hook for HomeScreen.
 * Triggers `fetchAll()` once on mount and exposes the full book store slice.
 *
 * Usage:
 *   const { trending, newReleases, popular, isTrendingLoading } = useBooks();
 */
export const useBooks = () => {
  const store = useBookStore();

  useEffect(() => {
    // Only fetch if all three lists are empty (i.e. first mount, not a re-render)
    if (
      store.trending.length    === 0 &&
      store.newReleases.length === 0 &&
      store.popular.length     === 0
    ) {
      store.fetchAll();
    }
  }, []);

  return store;
};