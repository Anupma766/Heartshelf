import { clsx, type ClassValue } from 'clsx';
import { AxiosError } from 'axios';

// ── Tailwind class merger ─────────────────────────────────────

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

// ── API error extraction ──────────────────────────────────────

export function getApiError(error: unknown): string {
  if (error instanceof AxiosError) {
    const data = error.response?.data;
    if (data?.message)        return data.message;
    if (typeof data === 'string') return data;
    if (error.response?.status === 401) return 'Invalid credentials. Please try again.';
    if (error.response?.status === 403) return 'You do not have permission for this action.';
    if (error.response?.status === 404) return 'The requested resource was not found.';
    if (error.response?.status === 409) return 'This resource already exists.';
    if (error.response?.status >= 500) return 'Server error. Please try again later.';
  }
  return 'An unexpected error occurred.';
}

// ── Number formatting ─────────────────────────────────────────

export function formatCount(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + 'M';
  if (n >= 1_000)     return (n / 1_000).toFixed(1) + 'K';
  return String(n);
}

// ── Star rendering ────────────────────────────────────────────

export function renderStars(rating: number): string {
  const full  = Math.round(rating);
  const empty = 5 - full;
  return '★'.repeat(full) + '☆'.repeat(empty);
}

// ── Date formatting ───────────────────────────────────────────

export function formatDate(isoString: string): string {
  return new Date(isoString).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  });
}

// ── Get user initials ─────────────────────────────────────────

export function getInitials(name: string): string {
  return name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);
}

// ── Debounce ──────────────────────────────────────────────────

export function debounce<T extends (...args: unknown[]) => void>(
  fn: T, delay: number
): (...args: Parameters<T>) => void {
  let timer: ReturnType<typeof setTimeout>;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}
