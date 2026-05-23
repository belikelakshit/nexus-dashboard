// ============================================================
// Nexus Dashboard - Users Routes (Admin Only)
// ============================================================

import { Router } from 'express';
import { UsersController } from '../controllers/users.controller';
import { authMiddleware, roleGuard } from '../middleware/auth.middleware';

const router = Router();
const usersController = new UsersController();

// All user management routes require auth + admin role
router.use(authMiddleware);
router.use(roleGuard('admin'));

router.get('/', (req, res) => usersController.getAll(req, res));
router.post('/', (req, res) => usersController.create(req, res));
router.put('/:id', (req, res) => usersController.update(req, res));
router.delete('/:id', (req, res) => usersController.delete(req, res));

export default router;
