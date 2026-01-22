import { create } from 'zustand';
import { AuthState } from '@/types';
import { supabaseAuthApi } from '@/services/supabase-api';
import toast from 'react-hot-toast';

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,

  login: async (email: string, password: string) => {
    try {
      const { user, token } = await supabaseAuthApi.login(email, password);
      set({ user, token, isAuthenticated: true });
      toast.success(`Welcome back, ${user.name}!`);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Login failed';
      toast.error(message);
      throw error;
    }
  },

  logout: async () => {
    try {
      await supabaseAuthApi.logout();
      set({ user: null, token: null, isAuthenticated: false });
      toast.success('Logged out successfully');
    } catch (error) {
      console.error('Logout error:', error);
      // Still clear the state even if API call fails
      set({ user: null, token: null, isAuthenticated: false });
    }
  },

  checkAuth: () => {
    const authData = supabaseAuthApi.checkAuth();
    if (authData) {
      set({
        user: authData.user,
        token: authData.token,
        isAuthenticated: true,
      });
    } else {
      set({
        user: null,
        token: null,
        isAuthenticated: false,
      });
    }
  },
}));