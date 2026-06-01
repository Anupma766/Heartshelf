import { CheckCircle, Info, XCircle, X } from 'lucide-react';
import { useToast } from '@/context/ToastContext';
import { cn } from '@/utils';
import type { ToastType } from '@/types';

const icons: Record<ToastType, React.ReactNode> = {
  success: <CheckCircle size={18} />,
  error:   <XCircle size={18} />,
  info:    <Info size={18} />,
};

const colorMap: Record<ToastType, string> = {
  success: 'bg-emerald-800 text-white',
  error:   'bg-red-700 text-white',
  info:    'bg-rose-900 text-white',
};

export function ToastContainer() {
  const { toasts, removeToast } = useToast();

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={cn(
            'flex items-center gap-3 px-4 py-3 rounded-xl shadow-modal',
            'pointer-events-auto animate-slide-up',
            colorMap[toast.type],
          )}
        >
          {icons[toast.type]}
          <span className="flex-1 text-sm font-medium">{toast.message}</span>
          <button
            onClick={() => removeToast(toast.id)}
            className="opacity-70 hover:opacity-100 transition-opacity"
          >
            <X size={16} />
          </button>
        </div>
      ))}
    </div>
  );
}
