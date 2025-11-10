import axiosInstance from './axios';
import { LoginRequest, LoginResponse } from '@/types/auth';

export const authApi = {
  login: async (credentials: LoginRequest): Promise<LoginResponse> => {
    const response = await axiosInstance.post<LoginResponse>(
      '/api/auth/login',
      credentials
    );
    return response.data;
  },

  logout: async (): Promise<void> => {
    // Xóa token local
    // Nếu có logout endpoint trên backend thì call ở đây
  },
};
