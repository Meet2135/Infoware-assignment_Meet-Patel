import { Router } from 'express';
import { createOrder, getOrders, updateOrderStatus } from '../controllers/order.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';
import { Role } from '@prisma/client';

const router = Router();

router.post('/', authenticate, authorize([Role.BUYER]), createOrder);
router.get('/', authenticate, getOrders);
router.patch('/:id/status', authenticate, authorize([Role.ADMIN]), updateOrderStatus);

export default router;
