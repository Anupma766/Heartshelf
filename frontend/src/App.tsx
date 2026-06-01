import { AuthProvider } from '@/context/AuthContext';
import { ToastProvider } from '@/context/ToastContext';
import { AppRouter } from '@/router/AppRouter';
import { ToastContainer } from '@/components/ui/Toast';

/**
 * Root application component.
 *
 * Provider order (outermost → innermost):
 *  1. ToastProvider  — global notifications, no auth dependency
 *  2. AuthProvider   — JWT auth state, uses toast for feedback
 *  3. AppRouter      — routing tree
 */
export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <AppRouter />
        <ToastContainer />
      </AuthProvider>
    </ToastProvider>
  );
}
