/**
 * API endpoint constants.
 * Centralised here so base URLs are changed in exactly one place.
 */

export const API = {
  DUMMYJSON_BASE:     'https://dummyjson.com',
  OPEN_LIBRARY_BASE:  'https://openlibrary.org',
  COVER_BASE:         'https://covers.openlibrary.org/b/id',

  // Open Library search endpoints
  SEARCH:             '/search.json',
  WORKS:              '/works',         // append /{id}.json

  // DummyJSON endpoints
  AUTH_LOGIN:         '/auth/login',

  // Query param defaults
  DEFAULT_LIMIT:      12,
  SEARCH_LIMIT:       20,

  // Cover sizes accepted by Open Library
  COVER_SIZES: {
    small:  'S',
    medium: 'M',
    large:  'L',
  },
} as const;

/**
 * Predefined subject queries for each home section.
 * Tweak these to change what each carousel shows.
 */
export const HOME_QUERIES = {
  trending:    'subject=fiction&sort=rating',
  newReleases: 'subject=literature&sort=new',
  popular:     'subject=classics&sort=readinglog',
} as const;