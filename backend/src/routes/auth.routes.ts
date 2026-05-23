// ============================================================
// Nexus Dashboard - Auth Routes
// ============================================================

import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';
import { authMiddleware } from '../middleware/auth.middleware';

const router = Router();
const authController = new AuthController();

// Public route — no auth needed
router.post('/login', (req, res) => authController.login(req, res));

// Protected route — requires valid JWT
router.get('/me', authMiddleware, (req, res) => authController.me(req, res));

export default router;
