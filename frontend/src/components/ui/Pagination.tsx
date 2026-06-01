import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/utils';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages: (number | '…')[] = [];

  if (totalPages <= 7) {
    for (let i = 0; i < totalPages; i++) pages.push(i);
  } else {
    pages.push(0);
    if (currentPage > 2) pages.push('…');
    for (let i = Math.max(1, currentPage - 1); i <= Math.min(totalPages - 2, currentPage + 1); i++) {
      pages.push(i);
    }
    if (currentPage < totalPages - 3) pages.push('…');
    pages.push(totalPages - 1);
  }

  return (
    <div className="flex items-center justify-center gap-1 mt-8">
      <PageBtn
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 0}
        aria-label="Previous page"
      >
        <ChevronLeft size={16} />
      </PageBtn>

      {pages.map((p, i) =>
        p === '…' ? (
          <span key={`ellipsis-${i}`} className="px-2 text-rose-400 text-sm">…</span>
        ) : (
          <PageBtn
            key={p}
            onClick={() => onPageChange(p as number)}
            active={p === currentPage}
          >
            {(p as number) + 1}
          </PageBtn>
        )
      )}

      <PageBtn
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage >= totalPages - 1}
        aria-label="Next page"
      >
        <ChevronRight size={16} />
      </PageBtn>
    </div>
  );
}

function PageBtn({
  children, onClick, disabled, active, ...rest
}: {
  children: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
  active?: boolean;
  'aria-label'?: string;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      {...rest}
      className={cn(
        'w-9 h-9 rounded-lg flex items-center justify-center text-sm font-medium',
        'border transition-all duration-200',
        'disabled:opacity-40 disabled:cursor-not-allowed',
        active
          ? 'bg-rose-600 border-rose-600 text-white'
          : 'border-mauve-200 text-rose-700 hover:border-rose-600 hover:text-rose-600',
      )}
    >
      {children}
    </button>
  );
}
