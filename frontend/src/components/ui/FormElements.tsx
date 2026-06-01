import { forwardRef, InputHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { cn, getInitials } from '@/utils';

// ── Input ─────────────────────────────────────────────────────

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, leftIcon, className, ...props }, ref) => (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-rose-900 mb-1.5">{label}</label>
      )}
      <div className="relative">
        {leftIcon && (
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-rose-300">
            {leftIcon}
          </div>
        )}
        <input
          ref={ref}
          className={cn(
            'w-full px-4 py-3 rounded-xl border bg-white text-rose-900 text-sm',
            'placeholder:text-rose-300 transition-all duration-200',
            'focus:outline-none focus:ring-2 focus:ring-rose-600 focus:border-transparent',
            error
              ? 'border-red-400 focus:ring-red-500'
              : 'border-mauve-200 hover:border-mauve-600',
            leftIcon && 'pl-10',
            className,
          )}
          {...props}
        />
      </div>
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  )
);
Input.displayName = 'Input';

// ── Textarea ──────────────────────────────────────────────────

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, className, ...props }, ref) => (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-rose-900 mb-1.5">{label}</label>
      )}
      <textarea
        ref={ref}
        rows={4}
        className={cn(
          'w-full px-4 py-3 rounded-xl border bg-white text-rose-900 text-sm resize-none',
          'placeholder:text-rose-300 transition-all duration-200',
          'focus:outline-none focus:ring-2 focus:ring-rose-600 focus:border-transparent',
          error ? 'border-red-400' : 'border-mauve-200 hover:border-mauve-600',
          className,
        )}
        {...props}
      />
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  )
);
Textarea.displayName = 'Textarea';

// ── Badge ─────────────────────────────────────────────────────

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

export function Badge({ children, className }: BadgeProps) {
  return (
    <span className={cn(
      'inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium',
      className,
    )}>
      {children}
    </span>
  );
}

// ── Spinner ───────────────────────────────────────────────────

export function Spinner({ size = 'md', className }: { size?: 'sm' | 'md' | 'lg'; className?: string }) {
  const sizeMap = { sm: 'h-4 w-4', md: 'h-6 w-6', lg: 'h-10 w-10' };
  return (
    <svg
      className={cn('animate-spin text-rose-600', sizeMap[size], className)}
      fill="none" viewBox="0 0 24 24"
    >
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
    </svg>
  );
}

// ── Avatar ────────────────────────────────────────────────────

interface AvatarProps {
  name: string;
  avatarUrl?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function Avatar({ name, avatarUrl, size = 'md', className }: AvatarProps) {
  const sizeMap = { sm: 'w-8 h-8 text-xs', md: 'w-10 h-10 text-sm', lg: 'w-16 h-16 text-xl' };
  if (avatarUrl) {
    return (
      <img
        src={avatarUrl} alt={name}
        className={cn('rounded-full object-cover', sizeMap[size], className)}
      />
    );
  }
  return (
    <div className={cn(
      'rounded-full bg-rose-600 text-white flex items-center justify-center font-semibold flex-shrink-0',
      sizeMap[size], className,
    )}>
      {getInitials(name)}
    </div>
  );
}

// ── Empty State ───────────────────────────────────────────────

interface EmptyStateProps {
  icon: string;
  title: string;
  description: string;
  action?: React.ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center text-center py-16 px-6">
      <span className="text-5xl mb-4">{icon}</span>
      <h3 className="font-display text-2xl font-semibold text-rose-900 mb-2">{title}</h3>
      <p className="text-rose-500 max-w-sm mb-6">{description}</p>
      {action}
    </div>
  );
}
