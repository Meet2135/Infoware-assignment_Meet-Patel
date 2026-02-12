import { Response } from 'express';
import prisma from '../utils/prisma';
import { AuthRequest } from '../middleware/auth.middleware';
import { UOM, OrderStatus } from '@prisma/client';
import { convertToStdUnit } from '../utils/uomConverter';
import logger from '../utils/logger';

export const createOrder = async (req: AuthRequest, res: Response) => {
    const { items } = req.body; // items: [{ productId, quantity, uom }]
    const buyerId = req.user!.userId;

    if (!items || !Array.isArray(items) || items.length === 0) {
        return res.status(400).json({ message: 'No items in order' });
    }

    try {
        const result = await prisma.$transaction(async (tx) => {
            // 1. Create the Order
            const order = await tx.order.create({
                data: {
                    buyerId,
                    status: OrderStatus.PENDING,
                    history: {
                        create: { status: OrderStatus.PENDING }
                    }
                }
            });

            // 2. Process each item
            for (const item of items) {
                const product = await tx.product.findUnique({
                    where: { id: item.productId },
                    include: { inventory: true }
                });

                if (!product || !product.inventory) {
                    throw new Error(`Product ${item.productId} not found or out of stock`);
                }

                // Convert requested quantity to Base UOM
                const { quantity: quantityInBaseUOM } = convertToStdUnit(item.quantity, item.uom);

                // Check Stock
                if (product.inventory.quantity < quantityInBaseUOM) {
                    throw new Error(`Insufficient stock for product ${product.name}`);
                }

                // Deduct Stock
                await tx.inventory.update({
                    where: { productId: product.id },
                    data: { quantity: { decrement: quantityInBaseUOM } }
                });

                // Add Order Item
                await tx.orderItem.create({
                    data: {
                        orderId: order.id,
                        productId: product.id,
                        quantity: item.quantity,
                        uom: item.uom,
                        price: product.price
                    }
                });
            }

            return order;
        });

        res.status(201).json(result);

    } catch (error: any) {
        console.error(error);
        res.status(400).json({ message: error.message || 'Order failed' });
    }
};

export const getOrders = async (req: AuthRequest, res: Response) => {
    const userId = req.user!.userId;
    const role = req.user!.role;

    try {
        const whereClause: any = {};

        if (role === 'BUYER') {
            whereClause.buyerId = userId;
        } else if (role === 'SUPPLIER') {
            // Find orders that contain products from this supplier
            whereClause.items = {
                some: {
                    product: {
                        supplierId: userId
                    }
                }
            };
        }
        // Admin sees all

        const orders = await prisma.order.findMany({
            where: whereClause,
            include: {
                items: {
                    include: { product: true }
                },
                history: true
            },
            orderBy: { createdAt: 'desc' }
        });

        res.json(orders);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

export const updateOrderStatus = async (req: AuthRequest, res: Response) => {
    const { id } = req.params;
    const { status } = req.body;
    const adminId = req.user!.userId;

    try {
        const order = await prisma.order.update({
            where: { id },
            data: {
                status: status as OrderStatus,
                history: {
                    create: { status: status as OrderStatus }
                }
            },
            include: { history: true }
        });

        logger.info(`Order ${id} status updated to ${status} by Admin ${adminId}`, {
            orderId: id,
            newStatus: status,
            updatedBy: adminId,
            timestamp: new Date()
        });

        res.json(order);
    } catch (error) {
        logger.error(`Failed to update order ${id}`, { error });
        res.status(500).json({ message: 'Server error' });
    }
};
