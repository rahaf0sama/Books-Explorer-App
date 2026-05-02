/**
 * General-purpose utility functions.
 * Keep these pure (no imports from the app layer) so they're easy to test.
 */

/**
 * Truncates a string to `maxLength` characters, appending "…" if cut.
 *
 * truncate("A very long title", 12) → "A very long…"
 */
export const truncate = (str: string, maxLength: number): string => {
  if (!str) return '';
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength).trimEnd() + '…';
};

/**
 * Formats a year number into a readable publish-year string.
 * Handles BC years gracefully.
 *
 * formatYear(2023) → "2023"
 * formatYear(-44)  → "44 BC"
 */
export const formatYear = (year: number | undefined): string => {
  if (!year) return 'Unknown year';
  if (year < 0)  return `${Math.abs(year)} BC`;
  return String(year);
};

/**
 * Capitalises the first letter of each word in a string.
 *
 * toTitleCase("the great gatsby") → "The Great Gatsby"
 */
export const toTitleCase = (str: string): string =>
  str.replace(/\b\w/g, (c) => c.toUpperCase());

/**
 * Generates the Open Library cover image URL from a cover ID.
 *
 * @param coverId   - The numeric cover ID from Open Library search results
 * @param size      - 'S' | 'M' | 'L'
 * @param fallback  - URL returned when coverId is undefined
 */
export const buildCoverUrl = (
  coverId:  number | undefined,
  size:     'S' | 'M' | 'L' = 'M',
  fallback: string = 'https://via.placeholder.com/128x192?text=No+Cover'
): string =>
  coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`
    : fallback;

/**
 * Returns a greeting based on the current hour.
 *
 * getGreeting() at 09:00 → "Good morning"
 */
export const getGreeting = (): string => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
};

/**
 * Safely parses JSON — returns `null` instead of throwing on malformed input.
 */
export const safeParseJSON = <T>(json: string): T | null => {
  try {
    return JSON.parse(json) as T;
  } catch {
    return null;
  }
};

/**
 * Removes duplicate objects from an array by a given key.
 *
 * dedupe(books, 'key') → unique books by Open Library key
 */
export const dedupe = <T extends Record<string, any>>(
  arr: T[],
  key: keyof T
): T[] => {
  const seen = new Set<T[keyof T]>();
  return arr.filter((item) => {
    if (seen.has(item[key])) return false;
    seen.add(item[key]);
    return true;
  });
};