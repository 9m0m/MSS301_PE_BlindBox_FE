import { create } from 'zustand';
import { User, UserRole } from '@/types/auth';
import { getToken, getUserInfo, setToken, setUserInfo, removeToken } from '@/lib/utils/token';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  
  // Actions
  setAuth: (token: string, user: User) => void;
  clearAuth: () => void;
  initAuth: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  isAdmin: false,

  setAuth: (token: string, user: User) => {
    setToken(token);
    setUserInfo(user);
    set({
      token,
      user,
      isAuthenticated: true,
      isAdmin: user.role === UserRole.ADMIN,
    });
  },

  clearAuth: () => {
    removeToken();
    set({
      user: null,
      token: null,
      isAuthenticated: false,
      isAdmin: false,
    });
  },

  initAuth: () => {
    const token = getToken();
    const user = getUserInfo();
    
    if (token && user) {
      set({
        token,
        user,
        isAuthenticated: true,
        isAdmin: user.role === UserRole.ADMIN,
      });
    }
  },
}));
