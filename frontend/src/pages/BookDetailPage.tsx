import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft, Bookmark, BookmarkCheck, BookOpen, Calendar, Star,
} from 'lucide-react';
import { useBookDetail } from '@/hooks/useBooks';
import { ShelfPickerModal } from '@/components/shelf/ShelfPickerModal';
import { BookGrid } from '@/components/book/BookGrid';
import { Button } from '@/components/ui/Button';
import { Spinner } from '@/components/ui/FormElements';
import { MOODS, SHELF_CATEGORIES, TROPES } from '@/constants';
import { formatCount, renderStars } from '@/utils';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';

export default function BookDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const { book, loading, error } = useBookDetail(Number(id));
  const [pickerOpen, setPickerOpen] = useState(false);
  const [shelfCategory, setShelfCategory] = useState(book?.userShelfCategory);

  // Sync local shelf state after book loads
  if (book && shelfCategory === undefined && book.userShelfCategory) {
    setShelfCategory(book.userShelfCategory);
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (error || !book) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <span className="text-5xl">📚</span>
        <h2 className="font-display text-2xl font-semibold text-rose-900">Book not found</h2>
        <Button onClick={() => navigate('/discover')}>Back to Discover</Button>
      </div>
    );
  }

  const trope = TROPES.find((t) => t.label === book.trope);
  const mood  = MOODS.find((m) => m.label === book.mood);
  const currentCat = SHELF_CATEGORIES.find((c) => c.key === shelfCategory);

  function handleShelfClick() {
    if (!isAuthenticated) {
      showToast('Please sign in to save books 📚', 'info');
      navigate('/login');
      return;
    }
    setPickerOpen(true);
  }

  return (
    <div className="min-h-screen bg-cream-50 animate-fade-in">
      {/* Back button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm text-rose-500 hover:text-rose-700 transition-colors mb-6"
        >
          <ArrowLeft size={16} /> Back
        </button>
      </div>

      {/* Hero section */}
      <div className="bg-gradient-to-b from-rose-50 to-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
          <div className="flex flex-col md:flex-row gap-8 lg:gap-12">
            {/* Cover */}
            <div className="flex-shrink-0">
              <div className="w-48 md:w-56 mx-auto md:mx-0 rounded-2xl overflow-hidden shadow-modal">
                {book.coverUrl ? (
                  <img src={book.coverUrl} alt={book.title} className="w-full aspect-[2/3] object-cover" />
                ) : (
                  <div
                    className="w-full aspect-[2/3] flex items-center justify-center
                               font-display text-6xl font-semibold text-white"
                    style={{
                      background: `linear-gradient(135deg, ${book.coverColor} 0%, color-mix(in srgb, ${book.coverColor} 60%, #000) 100%)`,
                    }}
                  >
                    {book.title[0]}
                  </div>
                )}
              </div>
            </div>

            {/* Info */}
            <div className="flex-1">
              <h1 className="font-display text-4xl lg:text-5xl font-semibold text-rose-900 leading-tight mb-2">
                {book.title}
              </h1>
              <p className="text-lg text-rose-500 mb-4">by {book.author}</p>

              {/* Rating */}
              <div className="flex items-center gap-3 mb-5">
                <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-200
                               px-3 py-1.5 rounded-lg">
                  <Star size={15} className="text-amber-500 fill-amber-500" />
                  <span className="font-semibold text-amber-700">{book.rating.toFixed(1)}</span>
                </div>
                <span className="text-sm text-rose-400">
                  {formatCount(book.reviewCount)} ratings
                </span>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {trope && (
                  <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full
                                   bg-mauve-100 text-mauve-700 text-sm font-medium border border-mauve-200">
                    {trope.icon} {book.trope}
                  </span>
                )}
                {mood && (
                  <span
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium"
                    style={{ background: mood.color, color: mood.textColor }}
                  >
                    {mood.icon} {book.mood}
                  </span>
                )}
                {book.publicationYear && (
                  <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full
                                   bg-rose-50 text-rose-600 text-sm font-medium border border-rose-100">
                    <Calendar size={13} /> {book.publicationYear}
                  </span>
                )}
                {book.pageCount && (
                  <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full
                                   bg-rose-50 text-rose-600 text-sm font-medium border border-rose-100">
                    <BookOpen size={13} /> {book.pageCount} pages
                  </span>
                )}
              </div>

              {/* Shelf action */}
              <div className="flex flex-wrap gap-3">
                <Button
                  size="lg"
                  variant={shelfCategory ? 'outline' : 'primary'}
                  onClick={handleShelfClick}
                >
                  {shelfCategory ? (
                    <><BookmarkCheck size={18} /> {currentCat?.label ?? 'On Shelf'}</>
                  ) : (
                    <><Bookmark size={18} /> Add to Shelf</>
                  )}
                </Button>
              </div>

              {/* Current shelf status */}
              {shelfCategory && currentCat && (
                <p className="mt-3 text-sm text-rose-500">
                  {currentCat.icon} Currently in <strong>{currentCat.label}</strong>
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Description + Details */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <h2 className="font-display text-2xl font-semibold text-rose-900 mb-4">About this book</h2>
            <p className="text-rose-800 leading-relaxed text-base whitespace-pre-line">
              {book.description}
            </p>
          </div>

          {/* Sidebar details */}
          <div className="bg-white border border-mauve-200 rounded-xl p-5 h-fit">
            <h3 className="font-semibold text-rose-900 mb-4 text-sm uppercase tracking-wider">
              Book Details
            </h3>
            <dl className="space-y-3">
              {[
                { label: 'Author',    value: book.author },
                { label: 'Published', value: book.publicationYear },
                { label: 'Publisher', value: book.publisher },
                { label: 'Pages',     value: book.pageCount },
                { label: 'ISBN',      value: book.isbn },
                { label: 'Trope',     value: book.trope },
                { label: 'Mood',      value: book.mood },
              ].map(({ label, value }) =>
                value ? (
                  <div key={label} className="flex justify-between gap-2">
                    <dt className="text-sm text-rose-400">{label}</dt>
                    <dd className="text-sm font-medium text-rose-800 text-right">{String(value)}</dd>
                  </div>
                ) : null
              )}
            </dl>
          </div>
        </div>

        {/* Similar Books */}
        {book.similarBooks && book.similarBooks.length > 0 && (
          <div className="mt-14">
            <h2 className="font-display text-3xl font-semibold text-rose-900 mb-2">
              You might also like
            </h2>
            <p className="text-rose-500 mb-6">Books with a similar trope or mood</p>
            <BookGrid books={book.similarBooks} />
          </div>
        )}
      </div>

      {/* Shelf Picker Modal */}
      {pickerOpen && (
        <ShelfPickerModal
          book={book}
          currentCategory={shelfCategory ?? undefined}
          onClose={() => setPickerOpen(false)}
          onSuccess={() => {
            setPickerOpen(false);
            // Reload book to get updated shelf status
            window.location.reload();
          }}
        />
      )}
    </div>
  );
}
