// ============================================================
// Nexus Dashboard - Shared TypeScript Interfaces
// ============================================================

export interface User {
  id: string;
  username: string;
  password: string;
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

export interface JwtPayload {
  userId: string;
  username: string;
  role: 'admin' | 'user';
  iat?: number;
  exp?: number;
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
  user: Omit<User, 'password'>;
}

// Extend Express Request to include authenticated user
declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}
