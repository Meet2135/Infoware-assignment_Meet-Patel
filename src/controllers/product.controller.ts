import type { Response } from 'express';
import prisma from '../utils/prisma';
import type { AuthRequest } from '../middleware/auth.middleware';
import { UOM } from '@prisma/client';

export const createProduct = async (req: AuthRequest, res: Response) => {
    try {
        const { name, description, price, baseUOM, initialStock } = req.body;
        const supplierId = req.user!.userId;

        if (!name || !baseUOM || !price) {
            return res.status(400).json({ message: 'Missing fields' });
        }

        const product = await prisma.product.create({
            data: {
                name,
                description,
                price: parseFloat(price),
                baseUOM: baseUOM as UOM,
                supplierId,
                inventory: {
                    create: {
                        quantity: initialStock || 0,
                    },
                },
            },
            include: { inventory: true },
        });

        res.status(201).json(product);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

export const getProducts = async (req: AuthRequest, res: Response) => {
    try {
        const products = await prisma.product.findMany({
            include: {
                inventory: true,
                supplier: {
                    select: { email: true, id: true },
                },
            },
        });
        res.json(products);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

export const updateStock = async (req: AuthRequest, res: Response) => {
    try {
        const { id } = req.params;
        const { quantity } = req.body; // Logic: Add/Subtract or Set? Assuming "Update" means "Set" or "Add"
        // "Update stock quantity" -> usually implies creating a new level or adding to it. 
        // Let's implement set absolute quantity for simplicity or add. 
        // Requirement: "order procurement unit should get updated dynamically... convert unit"

        // Simplest: receives new total quantity in Base UOM

        const product = await prisma.product.findUnique({ where: { id } });

        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        if (product.supplierId !== req.user!.userId) {
            return res.status(403).json({ message: 'Not authorized' });
        }

        const inventory = await prisma.inventory.update({
            where: { productId: id },
            data: { quantity: parseFloat(quantity) }
        });

        res.json(inventory);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};
