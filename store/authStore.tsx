import { User } from '@/types/auth';
import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

type AuthStore = {
  user: User | null;
  isAuthenticated: boolean;
  error: string | null;
  timeLeft: number | null;
  login: (user: User) => void;
  logout: () => void;
  setUser: (user: User) => void;
  setError: (error: string | null) => void;
  setTimeLeft: (seconds: number | null) => void;
  clearError: () => void;
};

export const useAuthStore = create<AuthStore>()(
  devtools(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      error: null,
      timeLeft: null,
      login: (user) =>
        set({ user, isAuthenticated: true, error: null, timeLeft: null }),
      logout: () =>
        set({ user: null, isAuthenticated: false, error: null, timeLeft: null }),
      setUser: (user) => set({ user }),
      setError: (error) => set({ error }),
      setTimeLeft: (timeLeft) => set({ timeLeft }),
      clearError: () => set({ error: null, timeLeft: null }),
    }),
    { name: 'AuthStore' }
  )
);

export const useAuthActions = () => {
  const { login, logout, setUser, setError, clearError, setTimeLeft, error } = useAuthStore();
  return { login, logout, setUser, setError, clearError, setTimeLeft, error };
};
