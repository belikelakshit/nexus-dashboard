// ============================================================
// Nexus Dashboard - Users Controller (Admin CRUD)
// ============================================================

import { Request, Response } from 'express';
import { UsersService } from '../services/users.service';
import { ApiResponse } from '../types';

const usersService = new UsersService();

export class UsersController {
  /**
   * GET /api/users — List all users (admin only)
   */
  async getAll(req: Request, res: Response): Promise<void> {
    try {
      const users = await usersService.getAll();
      const response: ApiResponse = { success: true, data: users };
      res.status(200).json(response);
    } catch (error) {
      res.status(500).json({ success: false, error: (error as Error).message });
    }
  }

  /**
   * POST /api/users — Create new user (admin only)
   */
  async create(req: Request, res: Response): Promise<void> {
    try {
      const user = await usersService.create(req.body);
      const response: ApiResponse = {
        success: true,
        data: user,
        message: `User "${user.name}" created successfully.`,
      };
      res.status(201).json(response);
    } catch (error) {
      res.status(400).json({ success: false, error: (error as Error).message });
    }
  }

  /**
   * PUT /api/users/:id — Update user (admin only)
   */
  async update(req: Request, res: Response): Promise<void> {
    try {
      const user = await usersService.update(req.params['id'], req.body);
      const response: ApiResponse = {
        success: true,
        data: user,
        message: `User "${user.name}" updated successfully.`,
      };
      res.status(200).json(response);
    } catch (error) {
      res.status(400).json({ success: false, error: (error as Error).message });
    }
  }

  /**
   * DELETE /api/users/:id — Delete user (admin only)
   */
  async delete(req: Request, res: Response): Promise<void> {
    try {
      await usersService.delete(req.params['id']);
      const response: ApiResponse = {
        success: true,
        message: 'User deleted successfully.',
      };
      res.status(200).json(response);
    } catch (error) {
      res.status(400).json({ success: false, error: (error as Error).message });
    }
  }
}
