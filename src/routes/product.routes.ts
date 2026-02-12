import { Router } from 'express';
import { createProduct, getProducts, updateStock } from '../controllers/product.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';
import { Role } from '@prisma/client';

const router = Router();

router.get('/', authenticate, getProducts);
router.post('/', authenticate, authorize([Role.SUPPLIER, Role.ADMIN]), createProduct);
router.patch('/:id/stock', authenticate, authorize([Role.SUPPLIER, Role.ADMIN]), updateStock);

export default router;
