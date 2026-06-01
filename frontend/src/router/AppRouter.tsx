import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Layout, ProtectedRoute, PublicOnlyRoute } from '@/components/layout/Layout';
import HomePage        from '@/pages/HomePage';
import DiscoverPage    from '@/pages/DiscoverPage';
import BookDetailPage  from '@/pages/BookDetailPage';
import ShelfPage       from '@/pages/ShelfPage';
import StatsPage       from '@/pages/StatsPage';
import ProfilePage     from '@/pages/ProfilePage';
import LoginPage       from '@/pages/auth/LoginPage';
import RegisterPage    from '@/pages/auth/RegisterPage';
import NotFoundPage    from '@/pages/NotFoundPage';

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/',          element: <HomePage /> },
      { path: '/discover',  element: <DiscoverPage /> },
      { path: '/books/:id', element: <BookDetailPage /> },

      // Authenticated routes
      {
        element: <ProtectedRoute />,
        children: [
          { path: '/shelf',   element: <ShelfPage />   },
          { path: '/stats',   element: <StatsPage />   },
          { path: '/profile', element: <ProfilePage /> },
        ],
      },

      // Public-only (redirect if already logged in)
      {
        element: <PublicOnlyRoute />,
        children: [
          { path: '/login',    element: <LoginPage />    },
          { path: '/register', element: <RegisterPage /> },
        ],
      },

      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
