import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { authApi } from '@/api/authApi';
import { tokenStorage } from '@/api/apiClient';
import type { LoginRequest, RegisterRequest, UserProfile } from '@/types';

// ── Context shape ─────────────────────────────────────────────

interface AuthContextValue {
  user: UserProfile | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login:    (data: LoginRequest)    => Promise<void>;
  register: (data: RegisterRequest) => Promise<void>;
  logout:   ()                      => void;
  updateUser: (user: UserProfile)   => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

// ── Provider ──────────────────────────────────────────────────

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser]         = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Re-hydrate user from token on page refresh
  useEffect(() => {
    const token = tokenStorage.getAccess();
    if (token) {
      authApi.getMe()
        .then(({ data }) => setUser(data.data))
        .catch(() => tokenStorage.clear())
        .finally(() => setIsLoading(false));
    } else {
      setIsLoading(false);
    }
  }, []);

  const login = useCallback(async (data: LoginRequest) => {
    const response = await authApi.login(data);
    const { accessToken, refreshToken, user: profile } = response.data.data;
    tokenStorage.setAccess(accessToken);
    tokenStorage.setRefresh(refreshToken);
    setUser(profile);
  }, []);

  const register = useCallback(async (data: RegisterRequest) => {
    const response = await authApi.register(data);
    const { accessToken, refreshToken, user: profile } = response.data.data;
    tokenStorage.setAccess(accessToken);
    tokenStorage.setRefresh(refreshToken);
    setUser(profile);
  }, []);

  const logout = useCallback(() => {
    tokenStorage.clear();
    setUser(null);
  }, []);

  const updateUser = useCallback((updated: UserProfile) => {
    setUser(updated);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: !!user,
      isLoading,
      login,
      register,
      logout,
      updateUser,
    }),
    [user, isLoading, login, register, logout, updateUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// ── Hook ──────────────────────────────────────────────────────

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
