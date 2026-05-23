// ============================================================
// Nexus Dashboard - Users Service (CRUD)
// ============================================================

import { v4 as uuidv4 } from 'uuid';
import { readData, writeData, simulateDelay } from '../utils/db';
import { User } from '../types';

type SafeUser = Omit<User, 'password'>;
type CreateUserDto = Omit<User, 'id' | 'createdAt' | 'avatar'>;
type UpdateUserDto = Partial<Omit<User, 'id' | 'createdAt' | 'password'>>;

export class UsersService {
  /**
   * Returns all users (passwords stripped)
   */
  async getAll(): Promise<SafeUser[]> {
    await simulateDelay(400);
    const users = readData<User>('users');
    return users.map(({ password: _p, ...u }) => u);
  }

  /**
   * Creates a new user with generated ID and timestamp
   */
  async create(dto: CreateUserDto): Promise<SafeUser> {
    await simulateDelay(500);
    const users = readData<User>('users');

    // Unique username check
    if (users.find((u) => u.username === dto.username)) {
      throw new Error(`Username "${dto.username}" is already taken.`);
    }

    const initials = dto.name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);

    const newUser: User = {
      id: `u${uuidv4().substring(0, 6)}`,
      username: dto.username,
      password: dto.password || 'user123', // Default password for demo
      name: dto.name,
      email: dto.email,
      role: dto.role,
      status: dto.status,
      createdAt: new Date().toISOString(),
      avatar: initials,
    };

    users.push(newUser);
    writeData('users', users);

    const { password: _p, ...safeUser } = newUser;
    return safeUser;
  }

  /**
   * Updates an existing user by ID
   */
  async update(id: string, dto: UpdateUserDto): Promise<SafeUser> {
    await simulateDelay(400);
    const users = readData<User>('users');
    const index = users.findIndex((u) => u.id === id);

    if (index === -1) {
      throw new Error(`User with ID "${id}" not found.`);
    }

    // Prevent overwriting system admin's role
    if (users[index].username === 'admin' && dto.role === 'user') {
      throw new Error('Cannot demote the primary admin account.');
    }

    users[index] = { ...users[index], ...dto };
    writeData('users', users);

    const { password: _p, ...safeUser } = users[index];
    return safeUser;
  }

  /**
   * Deletes a user by ID
   */
  async delete(id: string): Promise<void> {
    await simulateDelay(400);
    const users = readData<User>('users');
    const user = users.find((u) => u.id === id);

    if (!user) {
      throw new Error(`User with ID "${id}" not found.`);
    }

    if (user.username === 'admin') {
      throw new Error('Cannot delete the primary admin account.');
    }

    const filtered = users.filter((u) => u.id !== id);
    writeData('users', filtered);
  }
}
