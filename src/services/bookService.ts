import { openLibraryClient } from './api';
import { Book } from '@/store/useFavoritesStore';

// ─── Types ────────────────────────────────────────────────────────────────────

interface OLDoc {
  key:                string;
  title:              string;
  author_name?:       string[];
  cover_i?:           number;
  first_publish_year?: number;
  subject?:           string[];
}

interface OLSearchResponse {
  docs:      OLDoc[];
  numFound:  number;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Maps a raw Open Library document to our internal Book type */
const mapDoc = (doc: OLDoc): Book => ({
  key:               doc.key,
  title:             doc.title,
  author:            doc.author_name?.[0] ?? 'Unknown Author',
  cover_id:          doc.cover_i,
  first_publish_year: doc.first_publish_year,
  subjects:          doc.subject?.slice(0, 5),
});

/** Open Library cover URL helper */
export const getCoverUrl = (
  cover_id: number | undefined,
  size: 'S' | 'M' | 'L' = 'M'
): string =>
  cover_id
    ? `https://covers.openlibrary.org/b/id/${cover_id}-${size}.jpg`
    : 'https://via.placeholder.com/128x192?text=No+Cover';

// ─── API Calls ────────────────────────────────────────────────────────────────

/** Fetches trending books (proxied via subject search on Open Library) */
export const fetchTrending = async (): Promise<Book[]> => {
  const { data } = await openLibraryClient.get<OLSearchResponse>(
    '/search.json?subject=fiction&sort=rating&limit=12'
  );
  return data.docs.map(mapDoc);
};

/** Fetches newly published books */
export const fetchNewReleases = async (): Promise<Book[]> => {
  const { data } = await openLibraryClient.get<OLSearchResponse>(
    '/search.json?subject=literature&sort=new&limit=12'
  );
  return data.docs.map(mapDoc);
};

/** Fetches popular classics */
export const fetchPopular = async (): Promise<Book[]> => {
  const { data } = await openLibraryClient.get<OLSearchResponse>(
    '/search.json?subject=classics&sort=readinglog&limit=12'
  );
  return data.docs.map(mapDoc);
};


export const fetchBooksByPage = async (page: number): Promise<Book[]> => {
  const limit = 12;
  const offset = (page - 1) * limit;
  const { data } = await openLibraryClient.get<OLSearchResponse>(
    `/search.json?subject=fiction&limit=${limit}&offset=${offset}`
  );
  return data.docs.map(mapDoc);
};

/** Live search — called on debounced input change */
export const searchBooks = async (query: string): Promise<Book[]> => {
  if (!query.trim()) return [];
  const { data } = await openLibraryClient.get<OLSearchResponse>(
    `/search.json?q=${encodeURIComponent(query)}&limit=20`
  );
  return data.docs.map(mapDoc);
};

/** Fetches a single book's description from the Works API */
export const fetchBookDetail = async (
  workKey: string  // e.g. "/works/OL45804W"
): Promise<{ description: string }> => {
  const { data } = await openLibraryClient.get(`${workKey}.json`);
  const description =
    typeof data.description === 'string'
      ? data.description
      : data.description?.value ?? 'No description available.';
  return { description };
};