import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bookmark, BookmarkCheck } from 'lucide-react';
import type { BookSummary, ShelfCategory } from '@/types';
import { formatCount, renderStars, cn } from '@/utils';
import { ShelfPickerModal } from '@/components/shelf/ShelfPickerModal';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';

interface BookCardProps {
  book: BookSummary;
  currentCategory?: ShelfCategory;
  onShelfChange?: () => void;
  className?: string;
}

export function BookCard({ book, currentCategory, onShelfChange, className }: BookCardProps) {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const [pickerOpen, setPickerOpen] = useState(false);

  const handleShelfClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isAuthenticated) {
      showToast('Please sign in to save books to your shelf 📚', 'info');
      navigate('/login');
      return;
    }
    setPickerOpen(true);
  };

  return (
    <>
      <div
        className={cn(
          'group bg-white border border-mauve-200 rounded-xl overflow-hidden cursor-pointer',
          'transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1 hover:border-mauve-600',
          className,
        )}
        onClick={() => navigate(`/books/${book.id}`)}
      >
        {/* Cover */}
        <div className="relative aspect-[2/3] overflow-hidden">
          {book.coverUrl ? (
            <img
              src={book.coverUrl}
              alt={`${book.title} cover`}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div
              className="w-full h-full flex items-center justify-center text-white text-4xl font-display font-semibold"
              style={{ background: `linear-gradient(135deg, ${book.coverColor} 0%, color-mix(in srgb, ${book.coverColor} 70%, #000) 100%)` }}
            >
              {book.title[0]}
            </div>
          )}

          {/* Shelf button overlay */}
          <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <button
              onClick={handleShelfClick}
              className="w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center
                         border border-mauve-200 text-rose-600 hover:bg-rose-600 hover:text-white
                         hover:border-rose-600 transition-all duration-200"
              title={currentCategory ? 'Update shelf' : 'Add to shelf'}
            >
              {currentCategory ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
            </button>
          </div>
        </div>

        {/* Info */}
        <div className="p-3">
          <h3 className="font-display text-base font-semibold text-rose-900 leading-tight mb-0.5 line-clamp-2">
            {book.title}
          </h3>
          <p className="text-xs text-rose-500 mb-2">{book.author}</p>
          <div className="flex flex-wrap gap-1 mb-2">
            <span className="text-xs px-2 py-0.5 rounded-full bg-mauve-100 text-mauve-700 font-medium">
              {book.trope}
            </span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 font-medium">
              {book.mood}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-amber-500 text-xs tracking-tight">
              {renderStars(book.rating)}
            </span>
            <span className="text-xs text-rose-400">
              {book.rating.toFixed(1)} ({formatCount(book.reviewCount)})
            </span>
          </div>
        </div>
      </div>

      {pickerOpen && (
        <ShelfPickerModal
          book={book}
          currentCategory={currentCategory}
          onClose={() => setPickerOpen(false)}
          onSuccess={() => {
            setPickerOpen(false);
            onShelfChange?.();
          }}
        />
      )}
    </>
  );
}
