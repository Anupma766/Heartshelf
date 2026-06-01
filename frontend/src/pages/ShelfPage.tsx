import { useCallback, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, ArrowRight, RefreshCw } from 'lucide-react';
import { shelfApi } from '@/api/shelfApi';
import { SHELF_CATEGORIES } from '@/constants';
import { useShelf } from '@/hooks/useBooks';
import { useToast } from '@/context/ToastContext';
import { Button } from '@/components/ui/Button';
import { EmptyState, Spinner } from '@/components/ui/FormElements';
import { ShelfPickerModal } from '@/components/shelf/ShelfPickerModal';
import { formatCount, renderStars } from '@/utils';
import { cn } from '@/utils';
import type { ShelfCategory, ShelfEntry } from '@/types';

export default function ShelfPage() {
  const navigate = useNavigate();
  const { entries, loading, reload } = useShelf();
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState<ShelfCategory | 'ALL'>('ALL');
  const [movingBook, setMovingBook] = useState<ShelfEntry | null>(null);
  const [removing, setRemoving] = useState<number | null>(null);

  const filtered = activeTab === 'ALL'
    ? entries
    : entries.filter((e) => e.category === activeTab);

  const countFor = (cat: ShelfCategory | 'ALL') =>
    cat === 'ALL' ? entries.length : entries.filter((e) => e.category === cat).length;

  async function handleRemove(entry: ShelfEntry) {
    setRemoving(entry.book.id);
    try {
      await shelfApi.removeBook(entry.book.id);
      showToast('Removed from shelf', 'info');
      reload();
    } catch {
      showToast('Failed to remove book.', 'error');
    } finally {
      setRemoving(null);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream-50 animate-fade-in">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-display text-4xl font-semibold text-rose-900 mb-2">My Shelf</h1>
          <p className="text-rose-500">Your personal book collection</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 border-b border-mauve-200 mb-8 overflow-x-auto scrollbar-thin">
          {([{ key: 'ALL', label: 'All Books', icon: '📦' }, ...SHELF_CATEGORIES] as const).map((cat) => {
            const key = (cat as { key: ShelfCategory | 'ALL' }).key;
            const label = cat.label;
            const icon = cat.icon;
            const count = countFor(key);
            return (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={cn(
                  'flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap',
                  'border-b-2 -mb-px transition-all duration-200',
                  activeTab === key
                    ? 'border-rose-600 text-rose-600'
                    : 'border-transparent text-rose-500 hover:text-rose-700',
                )}
              >
                {icon} {label}
                <span className={cn(
                  'inline-flex items-center justify-center min-w-[20px] h-5 px-1.5',
                  'rounded-full text-xs font-semibold',
                  activeTab === key
                    ? 'bg-rose-600 text-white'
                    : 'bg-rose-100 text-rose-600',
                )}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Books list */}
        {filtered.length === 0 ? (
          <EmptyState
            icon="📚"
            title="Nothing here yet"
            description={
              activeTab === 'ALL'
                ? "You haven't saved any books yet. Start discovering!"
                : `No books in "${SHELF_CATEGORIES.find((c) => c.key === activeTab)?.label}" yet.`
            }
            action={
              <Button onClick={() => navigate('/discover')}>
                Discover Books <ArrowRight size={16} />
              </Button>
            }
          />
        ) : (
          <div className="flex flex-col gap-3">
            {filtered.map((entry) => (
              <ShelfBookItem
                key={entry.entryId}
                entry={entry}
                removing={removing === entry.book.id}
                onRemove={() => handleRemove(entry)}
                onMove={() => setMovingBook(entry)}
                onView={() => navigate(`/books/${entry.book.id}`)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Move modal */}
      {movingBook && (
        <ShelfPickerModal
          book={movingBook.book}
          currentCategory={movingBook.category}
          onClose={() => setMovingBook(null)}
          onSuccess={() => { setMovingBook(null); reload(); }}
        />
      )}
    </div>
  );
}

// ── ShelfBookItem ─────────────────────────────────────────────

function ShelfBookItem({
  entry, removing, onRemove, onMove, onView,
}: {
  entry: ShelfEntry;
  removing: boolean;
  onRemove: () => void;
  onMove: () => void;
  onView: () => void;
}) {
  const { book, category } = entry;
  const cat = SHELF_CATEGORIES.find((c) => c.key === category);

  return (
    <div className="flex gap-4 bg-white border border-mauve-200 rounded-xl p-4
                    hover:border-mauve-600 transition-all duration-200">
      {/* Cover */}
      <button onClick={onView} className="flex-shrink-0">
        {book.coverUrl ? (
          <img
            src={book.coverUrl}
            alt={book.title}
            className="w-14 h-20 rounded-lg object-cover"
          />
        ) : (
          <div
            className="w-14 h-20 rounded-lg flex items-center justify-center
                       font-display text-2xl font-semibold text-white"
            style={{
              background: `linear-gradient(135deg, ${book.coverColor}, color-mix(in srgb, ${book.coverColor} 60%, #000))`,
            }}
          >
            {book.title[0]}
          </div>
        )}
      </button>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <button onClick={onView} className="text-left group">
          <h3 className="font-display font-semibold text-rose-900 leading-tight
                         group-hover:text-rose-600 transition-colors line-clamp-1">
            {book.title}
          </h3>
          <p className="text-sm text-rose-400 mt-0.5">{book.author}</p>
        </button>

        <div className="flex flex-wrap items-center gap-2 mt-2">
          {cat && (
            <span className="text-xs px-2 py-1 rounded-full bg-rose-50 text-rose-600 font-medium border border-rose-100">
              {cat.icon} {cat.label}
            </span>
          )}
          <span className="text-xs text-rose-400">
            {renderStars(book.rating)} {book.rating.toFixed(1)} ({formatCount(book.reviewCount)})
          </span>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-2 mt-3">
          <Button size="sm" variant="outline" onClick={onMove}>
            <RefreshCw size={13} /> Move
          </Button>
          <Button size="sm" variant="ghost" onClick={onView}>
            View <ArrowRight size={13} />
          </Button>
          <Button
            size="sm"
            variant="ghost"
            className="text-red-500 hover:text-red-700 hover:bg-red-50"
            loading={removing}
            onClick={onRemove}
          >
            <Trash2 size={13} /> Remove
          </Button>
        </div>
      </div>
    </div>
  );
}
