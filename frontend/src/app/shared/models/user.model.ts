// ============================================================
// Nexus Dashboard - Shared TypeScript Models
// ============================================================

export interface User {
  id: string;
  username: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
  status: 'active' | 'inactive';
  createdAt: string;
  avatar?: string;
}

export interface Record {
  id: string;
  name: string;
  accessLevel: 'read' | 'write' | 'admin' | 'none';
  status: 'active' | 'inactive' | 'pending' | 'suspended';
  createdAt: string;
  ownerId: string;
  description?: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface LoginRequest {
  username: string;
  password: string;
  role: 'admin' | 'user';
}

export interface LoginResponse {
  token: string;
  user: User;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}
