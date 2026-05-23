// ============================================================
// Nexus Dashboard - JWT Authentication Middleware
// ============================================================

import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/jwt';
import { ApiResponse } from '../types';

/**
 * Middleware: Validates JWT from Authorization header
 * Attaches decoded user payload to req.user
 */
export function authMiddleware(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    const response: ApiResponse = {
      success: false,
      error: 'Access denied. No token provided.',
    };
    res.status(401).json(response);
    return;
  }

  const token = authHeader.substring(7); // strip "Bearer "

  try {
    const decoded = verifyToken(token);
    req.user = decoded;
    next();
  } catch {
    const response: ApiResponse = {
      success: false,
      error: 'Invalid or expired token.',
    };
    res.status(401).json(response);
  }
}

/**
 * Middleware factory: Role-based authorization guard
 * Usage: roleGuard('admin') — only allows admin users
 */
export function roleGuard(requiredRole: 'admin' | 'user') {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({ success: false, error: 'Not authenticated.' });
      return;
    }

    if (req.user.role !== requiredRole && req.user.role !== 'admin') {
      const response: ApiResponse = {
        success: false,
        error: `Access denied. Requires ${requiredRole} role.`,
      };
      res.status(403).json(response);
      return;
    }

    next();
  };
}
