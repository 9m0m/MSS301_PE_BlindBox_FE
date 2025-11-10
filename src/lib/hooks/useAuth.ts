'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/store/authStore';
import { authApi } from '@/lib/api/auth';
import { LoginRequest } from '@/types/auth';
import { toast } from 'sonner';

export const useAuth = () => {
  const router = useRouter();
  const { setAuth, clearAuth, isAuthenticated, isAdmin, user } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);

  const login = async (credentials: LoginRequest) => {
    setIsLoading(true);
    try {
      const response = await authApi.login(credentials);
      
      const user = {
        username: response.username,
        role: response.role,
        isActive: response.isActive,
      };

      setAuth(response.token, user);
      toast.success('Đăng nhập thành công!');
      router.push('/dashboard');
    } catch (error: any) {
      toast.error(error.response?.data || 'Đăng nhập thất bại');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    clearAuth();
    toast.success('Đã đăng xuất');
    router.push('/login');
  };

  return {
    login,
    logout,
    isLoading,
    isAuthenticated,
    isAdmin,
    user,
  };
};
