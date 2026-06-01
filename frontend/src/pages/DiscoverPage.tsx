import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal } from 'lucide-react';
import { BookGrid, BookGridSkeleton } from '@/components/book/BookGrid';
import { SearchBar } from '@/components/ui/SearchBar';
import { FilterBar } from '@/components/ui/FilterBar';
import { Pagination } from '@/components/ui/Pagination';
import { EmptyState } from '@/components/ui/FormElements';
import { Button } from '@/components/ui/Button';
import { useBooks } from '@/hooks/useBooks';
import type { Mood, Trope } from '@/types';

export default function DiscoverPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { data, loading, error, filters, updateFilters, goToPage } = useBooks({
    trope: (searchParams.get('trope') as Trope) || undefined,
    mood:  (searchParams.get('mood')  as Mood)  || undefined,
  });

  // Sync URL params → filter state on mount
  useEffect(() => {
    const trope = searchParams.get('trope') as Trope | null;
    const mood  = searchParams.get('mood')  as Mood  | null;
    if (trope || mood) {
      updateFilters({ trope: trope ?? undefined, mood: mood ?? undefined });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleTropeChange(trope: Trope | undefined) {
    updateFilters({ trope });
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      trope ? next.set('trope', trope) : next.delete('trope');
      return next;
    });
  }

  function handleMoodChange(mood: Mood | undefined) {
    updateFilters({ mood });
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      mood ? next.set('mood', mood) : next.delete('mood');
      return next;
    });
  }

  function handleClearAll() {
    updateFilters({ query: '', trope: undefined, mood: undefined });
    setSearchParams({});
  }

  const hasFilters = !!(filters.query || filters.trope || filters.mood);

  return (
    <div className="min-h-screen bg-cream-50 animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Page header */}
        <div className="mb-8">
          <h1 className="font-display text-4xl font-semibold text-rose-900 mb-2">
            Discover Books
          </h1>
          <p className="text-rose-500">
            Browse by trope, mood, or search — find your next favourite read.
          </p>
        </div>

        {/* Search + Clear */}
        <div className="flex gap-3 mb-6">
          <SearchBar
            value={filters.query ?? ''}
            onChange={(q) => updateFilters({ query: q })}
            className="flex-1 max-w-xl"
          />
          {hasFilters && (
            <Button variant="ghost" size="md" onClick={handleClearAll}>
              Clear all
            </Button>
          )}
        </div>

        {/* Filters */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-3">
            <SlidersHorizontal size={15} className="text-rose-400" />
            <span className="text-sm font-medium text-rose-500">Filter by</span>
          </div>
          <FilterBar
            selectedTrope={filters.trope}
            selectedMood={filters.mood}
            onTropeChange={handleTropeChange}
            onMoodChange={handleMoodChange}
          />
        </div>

        {/* Results meta */}
        {data && !loading && (
          <p className="text-sm text-rose-400 mb-4">
            {data.totalElements} book{data.totalElements !== 1 ? 's' : ''} found
            {hasFilters && ' for your filters'}
          </p>
        )}

        {/* Grid */}
        {error ? (
          <EmptyState
            icon="⚠️"
            title="Something went wrong"
            description={error}
            action={
              <Button onClick={() => updateFilters({})}>Try again</Button>
            }
          />
        ) : loading ? (
          <BookGridSkeleton count={12} />
        ) : data && data.content.length > 0 ? (
          <>
            <BookGrid books={data.content} />
            <Pagination
              currentPage={data.pageNumber}
              totalPages={data.totalPages}
              onPageChange={goToPage}
            />
          </>
        ) : (
          <EmptyState
            icon="🔍"
            title="No books found"
            description="Try adjusting your search or filters to find what you're looking for."
            action={
              <Button variant="outline" onClick={handleClearAll}>
                Clear filters
              </Button>
            }
          />
        )}
      </div>
    </div>
  );
}
