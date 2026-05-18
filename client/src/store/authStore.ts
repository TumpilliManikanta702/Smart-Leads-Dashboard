import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '../types';
import { api } from '../services/api';
import toast from 'react-hot-toast';
import axios from 'axios';

interface AuthState {
  user: User | null;
  token: string | null;
  setAuth: (user: User, token: string) => void;
  logout: () => void;
  checkAuth: () => void;
  login: (data: Record<string, unknown>) => Promise<boolean>;
  register: (data: Record<string, unknown>) => Promise<boolean>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      setAuth: (user, token) => set({ user, token }),
      logout: () => set({ user: null, token: null }),
      checkAuth: () => {
        // Token verification can be added here if there's an endpoint like /auth/me
      },
      login: async (data) => {
        try {
          const res = await api.post('/auth/login', data);
          set({ user: res.data.user, token: res.data.token });
          toast.success('Logged in successfully');
          return true;
        } catch (error) {
          if (axios.isAxiosError(error)) {
            toast.error(error.response?.data?.error || 'Login failed');
          } else {
            toast.error('Login failed');
          }
          return false;
        }
      },
      register: async (data) => {
        try {
          const res = await api.post('/auth/register', data);
          set({ user: res.data.user, token: res.data.token });
          toast.success('Registered successfully');
          return true;
        } catch (error) {
          if (axios.isAxiosError(error)) {
            toast.error(error.response?.data?.error || 'Registration failed');
          } else {
            toast.error('Registration failed');
          }
          return false;
        }
      },
    }),
    {
      name: 'auth-storage',
    }
  )
);
