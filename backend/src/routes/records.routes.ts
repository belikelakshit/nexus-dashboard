// ============================================================
// Nexus Dashboard - Records Routes
// ============================================================

import { Router } from 'express';
import { RecordsController } from '../controllers/records.controller';
import { authMiddleware } from '../middleware/auth.middleware';

const router = Router();
const recordsController = new RecordsController();

// All records routes require authentication
router.use(authMiddleware);

router.get('/', (req, res) => recordsController.getAll(req, res));

export default router;
