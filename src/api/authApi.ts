// src/api/authApi.ts
import axios from 'axios';

const API_BASE_URL = process.env.VITE_API_URL || 'http://localhost:3000/api';

interface User {
  id: number;
  email: string;
  name: string;
  role: 'consumer' | 'farmer' | 'admin';
  avatar?: string;
}

interface AuthResponse {
  user: User;
  token: string;
  message: string;
}

interface LoginCredentials {
  email: string;
  password: string;
}

interface SignUpData {
  email: string;
  name: string;
  password: string;
  role?: 'consumer' | 'farmer' | 'admin';
}

const authApi = {
  signup: async (userData: SignUpData): Promise<AuthResponse> => {
    const response = await axios.post<AuthResponse>(`${API_BASE_URL}/auth/signup`, userData);
    return response.data;
  },

  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const response = await axios.post<AuthResponse>(`${API_BASE_URL}/auth/login`, credentials);
    return response.data;
  },

  logout: async (): Promise<void> => {
    await axios.post(`${API_BASE_URL}/auth/logout`);
  },

  getCurrentUser: async (): Promise<User> => {
    const response = await axios.get<User>(`${API_BASE_URL}/auth/me`);
    return response.data;
  },

  updateProfile: async (userData: Partial<User>): Promise<User> => {
    const response = await axios.put<User>(`${API_BASE_URL}/auth/profile`, userData);
    return response.data;
  },

  changePassword: async (currentPassword: string, newPassword: string): Promise<void> => {
    await axios.post(`${API_BASE_URL}/auth/change-password`, {
      currentPassword,
      newPassword
    });
  },

  requestPasswordReset: async (email: string): Promise<void> => {
    await axios.post(`${API_BASE_URL}/auth/request-password-reset`, { email });
  },

  resetPassword: async (token: string, newPassword: string): Promise<void> => {
    await axios.post(`${API_BASE_URL}/auth/reset-password`, {
      token,
      newPassword
    });
  }
};

export default authApi;
