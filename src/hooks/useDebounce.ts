import { useRef, useCallback } from 'react';

/**
 * Returns a debounced version of the provided function.
 * The inner function is only invoked after `delay` ms of inactivity.
 *
 * Usage:
 *   const debouncedSearch = useDebounce((q: string) => search(q), 500);
 */
export function useDebounce<T extends (...args: any[]) => any>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  return useCallback(
    (...args: Parameters<T>) => {
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => fn(...args), delay);
    },
    [fn, delay]
  );
}