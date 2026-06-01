import { useState } from 'react';
import { X } from 'lucide-react';
import { shelfApi } from '@/api/shelfApi';
import { SHELF_CATEGORIES } from '@/constants';
import { useToast } from '@/context/ToastContext';
import { Button } from '@/components/ui/Button';
import { cn } from '@/utils';
import type { BookSummary, ShelfCategory } from '@/types';

interface ShelfPickerModalProps {
  book: BookSummary;
  currentCategory?: ShelfCategory;
  onClose: () => void;
  onSuccess: () => void;
}

export function ShelfPickerModal({
  book, currentCategory, onClose, onSuccess,
}: ShelfPickerModalProps) {
  const { showToast } = useToast();
  const [selected, setSelected] = useState<ShelfCategory | null>(currentCategory ?? null);
  const [loading, setLoading] = useState(false);

  async function handleSave() {
    if (!selected) return;
    setLoading(true);
    try {
      await shelfApi.addBook({ bookId: book.id, category: selected });
      const cat = SHELF_CATEGORIES.find((c) => c.key === selected);
      showToast(`Added to "${cat?.label}" ${cat?.icon}`, 'success');
      onSuccess();
    } catch {
      showToast('Failed to update shelf. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  }

  async function handleRemove() {
    setLoading(true);
    try {
      await shelfApi.removeBook(book.id);
      showToast('Removed from shelf', 'info');
      onSuccess();
    } catch {
      showToast('Failed to remove book.', 'error');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-modal w-full max-w-sm animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-mauve-100">
          <div>
            <h2 className="font-display text-xl font-semibold text-rose-900">Add to Shelf</h2>
            <p className="text-sm text-rose-500 mt-0.5 line-clamp-1">{book.title}</p>
          </div>
          <button
            onClick={onClose}
            className="text-rose-400 hover:text-rose-700 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Options */}
        <div className="p-4 flex flex-col gap-2">
          {SHELF_CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setSelected(cat.key)}
              className={cn(
                'flex items-center gap-3 w-full px-4 py-3 rounded-xl border-2 text-left',
                'transition-all duration-200',
                selected === cat.key
                  ? 'border-rose-600 bg-rose-50 text-rose-700'
                  : 'border-mauve-200 text-rose-800 hover:border-mauve-600',
              )}
            >
              <span className="text-xl">{cat.icon}</span>
              <div>
                <p className="text-sm font-medium">{cat.label}</p>
                <p className="text-xs text-rose-400">{cat.description}</p>
              </div>
              {selected === cat.key && (
                <span className="ml-auto text-rose-600 font-bold">✓</span>
              )}
            </button>
          ))}
        </div>

        {/* Actions */}
        <div className="px-4 pb-5 flex flex-col gap-2">
          <Button
            fullWidth
            loading={loading}
            disabled={!selected}
            onClick={handleSave}
          >
            Save to Shelf
          </Button>
          {currentCategory && (
            <Button variant="ghost" fullWidth onClick={handleRemove} disabled={loading}>
              Remove from shelf
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
