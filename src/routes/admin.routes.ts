import { Router } from 'express';
import { getAnalytics } from '../controllers/admin.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';
import { Role } from '@prisma/client';

const router = Router();

router.get('/analytics', authenticate, authorize([Role.ADMIN]), getAnalytics);

export default router;
