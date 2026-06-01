import { useEffect, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { cn } from '@/utils';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  autoFocus?: boolean;
}

export function SearchBar({
  value,
  onChange,
  placeholder = 'Search by title or author…',
  className,
  autoFocus,
}: SearchBarProps) {
  const [local, setLocal] = useState(value);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  // Sync local state if parent resets value
  useEffect(() => { setLocal(value); }, [value]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const v = e.target.value;
    setLocal(v);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => onChange(v), 350);
  }

  function handleClear() {
    setLocal('');
    onChange('');
  }

  return (
    <div className={cn('relative', className)}>
      <Search
        size={18}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-rose-400 pointer-events-none"
      />
      <input
        type="text"
        value={local}
        onChange={handleChange}
        placeholder={placeholder}
        autoFocus={autoFocus}
        className="w-full pl-11 pr-10 py-3 rounded-full border border-mauve-200 bg-white
                   text-sm text-rose-900 placeholder:text-rose-300
                   focus:outline-none focus:ring-2 focus:ring-rose-600 focus:border-transparent
                   hover:border-mauve-600 transition-all duration-200"
      />
      {local && (
        <button
          onClick={handleClear}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-rose-400
                     hover:text-rose-700 transition-colors"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}
