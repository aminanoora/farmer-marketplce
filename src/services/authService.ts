// src/api/authService.ts
import axios, { AxiosInstance } from 'axios';

interface User {
  id: number;
  email: string;
  name: string;
  role: 'consumer' | 'farmer' | 'admin';
  avatar?: string;
}

interface LoginResponse {
  user: User;
  token: string;
  message: string;
}

interface SignupResponse {
  user: User;
  token: string;
  message: string;
}

class AuthService {
  private apiClient: AxiosInstance;

  constructor() {
    this.apiClient = axios.create({
      baseURL: process.env.VITE_API_URL || 'http://localhost:3000/api',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.setupInterceptors();
  }

  private setupInterceptors() {
    this.apiClient.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('authToken');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    this.apiClient.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          localStorage.removeItem('authToken');
          localStorage.removeItem('userData');
          window.location.href = '/login?reason=expired';
        }
        return Promise.reject(error);
      }
    );
  }

  async signup(email: string, name: string, password: string, role: 'consumer' | 'farmer' | 'admin' = 'consumer'): Promise<SignupResponse> {
    const response = await this.apiClient.post<SignupResponse>('/auth/signup', {
      email,
      name,
      password,
      role,
    });
    return response.data;
  }

  async login(email: string, password: string): Promise<LoginResponse> {
    const response = await this.apiClient.post<LoginResponse>('/auth/login', {
      email,
      password,
    });
    return response.data;
  }

  async logout(): Promise<void> {
    await this.apiClient.post('/auth/logout');
  }

  async getCurrentUser(): Promise<User> {
    const response = await this.apiClient.get<User>('/auth/me');
    return response.data;
  }

  async updateProfile(name: string): Promise<User> {
    const response = await this.apiClient.put<User>('/auth/profile', { name });
    return response.data;
  }

  async changePassword(currentPassword: string, newPassword: string): Promise<void> {
    await this.apiClient.post('/auth/change-password', {
      currentPassword,
      newPassword,
    });
  }

  async requestPasswordReset(email: string): Promise<void> {
    await this.apiClient.post('/auth/request-password-reset', { email });
  }

  async resetPassword(token: string, newPassword: string): Promise<void> {
    await this.apiClient.post('/auth/reset-password', {
      token,
      newPassword,
    });
  }

  setToken(token: string): void {
    localStorage.setItem('authToken', token);
  }

  getToken(): string | null {
    return localStorage.getItem('authToken');
  }

  setUserData(user: User): void {
    localStorage.setItem('userData', JSON.stringify(user));
  }

  getUserData(): User | null {
    const data = localStorage.getItem('userData');
    if (data) {
      return JSON.parse(data);
    }
    return null;
  }

  logoutLocal(): void {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  getRole(): 'consumer' | 'farmer' | 'admin' | null {
    const user = this.getUserData();
    return user?.role || null;
  }

  isAdmin(): boolean {
    return this.getRole() === 'admin';
  }

  isFarmer(): boolean {
    return this.getRole() === 'farmer';
  }

  isConsumer(): boolean {
    return this.getRole() === 'consumer';
  }
}

export default new AuthService();
