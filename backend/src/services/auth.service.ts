// ============================================================
// Nexus Dashboard - Authentication Service (Business Logic)
// ============================================================

import bcrypt from 'bcryptjs';
import { readData, simulateDelay } from '../utils/db';
import { signToken } from '../utils/jwt';
import { User, LoginRequest, LoginResponse } from '../types';

export class AuthService {
  /**
   * Validates credentials and returns JWT + user data
   * Simulates real DB lookup with artificial delay
   */
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    await simulateDelay(600); // Realistic async delay

    const users = readData<User>('users');

    // Find user by username
    const user = users.find((u) => u.username === credentials.username);

    if (!user) {
      throw new Error('Invalid username or password.');
    }

    // Verify role matches
    if (user.role !== credentials.role) {
      throw new Error(`Account role mismatch. Please select "${user.role}" role.`);
    }

    // For demo: plain text password check (admin123, user123)
    // In production, use bcrypt.compare(credentials.password, user.password)
    const plainPasswords: Record<string, string> = {
      admin: 'admin123',
      user: 'user123',
      'sarah.k': 'user123',
      'mike.r': 'user123',
      'priya.s': 'user123',
    };

    const isValid = plainPasswords[user.username] === credentials.password;
    if (!isValid) {
      throw new Error('Invalid username or password.');
    }

    if (user.status === 'inactive') {
      throw new Error('Account is deactivated. Contact administrator.');
    }

    // Sign JWT token
    const token = signToken({
      userId: user.id,
      username: user.username,
      role: user.role,
    });

    // Return token + user (without password)
    const { password: _pwd, ...safeUser } = user;
    return { token, user: safeUser };
  }
}
