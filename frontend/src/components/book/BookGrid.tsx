import { BookCard } from './BookCard';
import type { BookSummary, ShelfCategory } from '@/types';
import { cn } from '@/utils';

interface BookGridProps {
  books: BookSummary[];
  shelfMap?: Record<number, ShelfCategory>;
  onShelfChange?: () => void;
  className?: string;
}

export function BookGrid({ books, shelfMap = {}, onShelfChange, className }: BookGridProps) {
  return (
    <div className={cn(
      'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4',
      className,
    )}>
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          currentCategory={shelfMap[book.id]}
          onShelfChange={onShelfChange}
        />
      ))}
    </div>
  );
}

// ── Skeleton loader ───────────────────────────────────────────

function SkeletonCard() {
  return (
    <div className="bg-white border border-mauve-200 rounded-xl overflow-hidden animate-pulse">
      <div className="aspect-[2/3] bg-mauve-100" />
      <div className="p-3 space-y-2">
        <div className="h-4 bg-mauve-100 rounded w-5/6" />
        <div className="h-3 bg-mauve-100 rounded w-2/3" />
        <div className="flex gap-1">
          <div className="h-5 bg-mauve-100 rounded-full w-20" />
          <div className="h-5 bg-mauve-100 rounded-full w-16" />
        </div>
        <div className="h-3 bg-mauve-100 rounded w-1/2" />
      </div>
    </div>
  );
}

export function BookGridSkeleton({ count = 12 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
