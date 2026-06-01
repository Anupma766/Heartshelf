import { Trope, Mood, ShelfCategory } from '@/types';

// ── Tropes ────────────────────────────────────────────────────

export const TROPES: Array<{ key: Trope; label: string; icon: string; description: string }> = [
  { key: 'ENEMIES_TO_LOVERS',  label: 'Enemies to Lovers',  icon: '⚔️',  description: 'From conflict to passion' },
  { key: 'ARRANGED_MARRIAGE',  label: 'Arranged Marriage',  icon: '💍',  description: 'Obligation becomes desire' },
  { key: 'FAKE_DATING',        label: 'Fake Dating',        icon: '🎭',  description: 'Pretend love turns real' },
  { key: 'FRIENDS_TO_LOVERS',  label: 'Friends to Lovers',  icon: '🌸',  description: 'Friendship blossoms into love' },
  { key: 'SLOW_BURN',          label: 'Slow Burn',          icon: '🕯️',  description: 'Worth every agonising page' },
  { key: 'GRUMPY_SUNSHINE',    label: 'Grumpy × Sunshine',  icon: '☀️',  description: 'Opposites make perfect sense' },
  { key: 'SECOND_CHANCE',      label: 'Second Chance',      icon: '🌙',  description: 'Love gets another try' },
];

// ── Moods ─────────────────────────────────────────────────────

export const MOODS: Array<{
  key: Mood;
  label: string;
  icon: string;
  color: string;
  textColor: string;
  description: string;
}> = [
  { key: 'EMOTIONAL',     label: 'Emotional',     icon: '😭', color: '#F0E6FA', textColor: '#6B21A8', description: 'Bring tissues' },
  { key: 'COZY',          label: 'Cozy',          icon: '🧸', color: '#FEF3C7', textColor: '#92400E', description: 'Curl up and relax' },
  { key: 'FUNNY',         label: 'Funny',         icon: '😂', color: '#DCFCE7', textColor: '#166534', description: 'Laugh out loud' },
  { key: 'HEARTWARMING',  label: 'Heartwarming',  icon: '🥰', color: '#FCE7F3', textColor: '#9D174D', description: 'Feel-good reads' },
  { key: 'ANGSTY',        label: 'Angsty',        icon: '💔', color: '#FEE2E2', textColor: '#991B1B', description: 'Beautifully painful' },
];

// ── Shelf Categories ──────────────────────────────────────────

export const SHELF_CATEGORIES: Array<{
  key: ShelfCategory;
  label: string;
  icon: string;
  description: string;
}> = [
  { key: 'WANT_TO_READ',      label: 'Want to Read',      icon: '📚', description: 'On your reading list' },
  { key: 'CURRENTLY_READING', label: 'Currently Reading', icon: '📖', description: 'In progress' },
  { key: 'FINISHED',          label: 'Finished Reading',  icon: '✅', description: 'Completed reads' },
  { key: 'FAVORITES',         label: 'Favorites',         icon: '❤️', description: 'All-time loves' },
];

// ── Misc ──────────────────────────────────────────────────────

export const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

export const BOOKS_PER_PAGE = 12;

export const SORT_OPTIONS = [
  { value: 'reviewCount,desc', label: 'Most Popular' },
  { value: 'rating,desc',      label: 'Highest Rated' },
  { value: 'publicationYear,desc', label: 'Newest First' },
  { value: 'title,asc',        label: 'Title A–Z' },
];
