"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateStock = exports.getProducts = exports.createProduct = void 0;
const prisma_1 = require("../utils/prisma");
const client_1 = require("@prisma/client");
const createProduct = async (req, res) => {
    try {
        const { name, description, price, baseUOM, initialStock } = req.body;
        const supplierId = req.user.userId;
        if (!name || !baseUOM || !price) {
            return res.status(400).json({ message: 'Missing fields' });
        }
        const product = await prisma_1.default.product.create({
            data: {
                name,
                description,
                price: parseFloat(price),
                baseUOM: baseUOM,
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
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};
exports.createProduct = createProduct;
const getProducts = async (req, res) => {
    try {
        const products = await prisma_1.default.product.findMany({
            include: {
                inventory: true,
                supplier: {
                    select: { email: true, id: true },
                },
            },
        });
        res.json(products);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};
exports.getProducts = getProducts;
const updateStock = async (req, res) => {
    try {
        const { id } = req.params;
        const { quantity } = req.body; // Logic: Add/Subtract or Set? Assuming "Update" means "Set" or "Add"
        // "Update stock quantity" -> usually implies creating a new level or adding to it. 
        // Let's implement set absolute quantity for simplicity or add. 
        // Requirement: "order procurement unit should get updated dynamically... convert unit"
        // Simplest: receives new total quantity in Base UOM
        const product = await prisma_1.default.product.findUnique({ where: { id } });
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        if (product.supplierId !== req.user.userId) {
            return res.status(403).json({ message: 'Not authorized' });
        }
        const inventory = await prisma_1.default.inventory.update({
            where: { productId: id },
            data: { quantity: parseFloat(quantity) }
        });
        res.json(inventory);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};
exports.updateStock = updateStock;
//# sourceMappingURL=product.controller.js.map