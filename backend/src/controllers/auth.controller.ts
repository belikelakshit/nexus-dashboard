// ============================================================
// Nexus Dashboard - Auth Controller
// ============================================================

import { Request, Response } from 'express';
import { AuthService } from '../services/auth.service';
import { ApiResponse, LoginRequest, LoginResponse } from '../types';

const authService = new AuthService();

export class AuthController {
  /**
   * POST /api/auth/login
   * Authenticates user and returns JWT token
   */
  async login(req: Request, res: Response): Promise<void> {
    try {
      const credentials = req.body as LoginRequest;

      if (!credentials.username || !credentials.password || !credentials.role) {
        const response: ApiResponse = {
          success: false,
          error: 'Username, password and role are required.',
        };
        res.status(400).json(response);
        return;
      }

      const result = await authService.login(credentials);

      const response: ApiResponse<LoginResponse> = {
        success: true,
        data: result,
        message: `Welcome back, ${result.user.name}!`,
      };

      res.status(200).json(response);
    } catch (error) {
      const response: ApiResponse = {
        success: false,
        error: error instanceof Error ? error.message : 'Authentication failed.',
      };
      res.status(401).json(response);
    }
  }

  /**
   * GET /api/auth/me
   * Returns currently authenticated user from token
   */
  async me(req: Request, res: Response): Promise<void> {
    const response: ApiResponse = {
      success: true,
      data: req.user,
    };
    res.status(200).json(response);
  }
}
