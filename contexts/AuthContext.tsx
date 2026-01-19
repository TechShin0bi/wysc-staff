'use client';

import { useHttpClient } from '@/hook/useHttpClient';
import routes from '@/routes';
import { login_url, logout_url } from '@/service/endpoints';
import { useAuthActions, useAuthStore } from '@/store/authStore';
import { User } from '@/types/auth';
import { authTokenExpiration } from '@/utils/const ';
import Cookies from 'js-cookie';
import { useRouter, useSearchParams } from 'next/navigation';
import { createContext, ReactNode, useContext } from 'react';

type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  loginUser: (username: string, password: string) => Promise<void>;
  logoutUser: () => Promise<void>;
  setUser: (user: User) => void;
  error: string | null;
  clearError: () => void;
  timeLeft: number | null;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const { login, logout, setUser, error, clearError, setError } = useAuthActions();
  const http = useHttpClient();
  const router = useRouter();
  const searchParams = useSearchParams();

  const loginUser = async (username: string, password: string) => {
    try {
      const data = await http.post<{ user: User; access: string }>(login_url, {
        username,
        password,
        user_type: 21,
      });

      // http.setAuthToken(data.access);
      login(data.user);
      const expiration = new Date(Date.now() + 60 * 60 * 1000); // 1 hour
      Cookies.set(authTokenExpiration, expiration.toISOString(), { path: '/' });
      const redirectUrl = searchParams.get('callbackUrl') || routes.adminDashboard;
      router.push(redirectUrl);
    } catch (err: any) {
      setError(err.message || 'Login failed');
    }
  };

  const logoutUser = async () => {
    try {
      await http.post(logout_url);
      http.removeAuthToken();
      logout();
      router.push(routes.login);
    } catch (err: any) {
      console.error(err);
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated, loginUser, logoutUser, setUser, error, clearError, timeLeft: null }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
