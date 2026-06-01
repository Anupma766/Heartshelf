// ═══════════════════════════════════════════════════════════════
//  HeartShelf — Shared TypeScript Types
// ═══════════════════════════════════════════════════════════════

// ── Enums (must match Java backend exactly) ───────────────────

export type Trope =
  | 'ENEMIES_TO_LOVERS'
  | 'ARRANGED_MARRIAGE'
  | 'FAKE_DATING'
  | 'FRIENDS_TO_LOVERS'
  | 'SLOW_BURN'
  | 'GRUMPY_SUNSHINE'
  | 'SECOND_CHANCE';

export type Mood =
  | 'EMOTIONAL'
  | 'COZY'
  | 'FUNNY'
  | 'HEARTWARMING'
  | 'ANGSTY';

export type ShelfCategory =
  | 'WANT_TO_READ'
  | 'CURRENTLY_READING'
  | 'FINISHED'
  | 'FAVORITES';

// ── API Envelope ──────────────────────────────────────────────

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
  timestamp: string;
}

export interface PagedResponse<T> {
  content: T[];
  pageNumber: number;
  pageSize: number;
  totalElements: number;
  totalPages: number;
  last: boolean;
  first: boolean;
}

// ── Auth ──────────────────────────────────────────────────────

export interface UserProfile {
  id: number;
  name: string;
  email: string;
  bio?: string;
  avatarUrl?: string;
  createdAt: string;
}

export interface AuthTokenResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresIn: number;
  user: UserProfile;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

// ── Books ─────────────────────────────────────────────────────

export interface BookSummary {
  id: number;
  title: string;
  author: string;
  coverUrl?: string;
  coverColor: string;
  trope: string;    // display name from backend e.g. "Enemies to Lovers"
  mood: string;     // display name from backend e.g. "Funny"
  rating: number;
  reviewCount: number;
  publicationYear?: number;
}

export interface BookDetail extends BookSummary {
  description: string;
  publisher?: string;
  isbn?: string;
  pageCount?: number;
  createdAt: string;
  userShelfCategory?: ShelfCategory;
  similarBooks: BookSummary[];
}

// ── Shelf ─────────────────────────────────────────────────────

export interface ShelfEntry {
  entryId: number;
  book: BookSummary;
  category: ShelfCategory;
  userRating?: number;
  userNotes?: string;
  addedAt: string;
  updatedAt: string;
}

export interface AddToShelfRequest {
  bookId: number;
  category: ShelfCategory;
}

export interface UpdateShelfEntryRequest {
  category?: ShelfCategory;
  userRating?: number;
  userNotes?: string;
}

// ── Stats ─────────────────────────────────────────────────────

export interface ReadingStats {
  totalSaved: number;
  totalFinished: number;
  currentlyReading: number;
  wantToRead: number;
  favorites: number;
  favoriteTrope?: string;
  favoriteTropeDisplayName?: string;
  booksByCategory: Record<string, number>;
  booksByTrope: Record<string, number>;
}

// ── Filter State ──────────────────────────────────────────────

export interface BookFilters {
  query?: string;
  trope?: Trope;
  mood?: Mood;
  page: number;
  size: number;
}

// ── Toast ─────────────────────────────────────────────────────

export type ToastType = 'success' | 'error' | 'info';

export interface Toast {
  id: string;
  message: string;
  type: ToastType;
}
