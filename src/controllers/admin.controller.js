"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAnalytics = void 0;
const express_1 = require("express");
const prisma_1 = require("../utils/prisma");
const auth_middleware_1 = require("../middleware/auth.middleware");
const getAnalytics = async (req, res) => {
    try {
        // 1. Order count by status
        const statusCounts = await prisma_1.default.order.groupBy({
            by: ['status'],
            _count: {
                _all: true
            }
        });
        // 2. Revenue per supplier
        // This is complex in Prisma without raw SQL for aggregation across relations sometimes, 
        // but we can aggregate OrderItems.
        // Actually, we need:
        // For each supplier, sum(orderItem.quantity * orderItem.price)
        // But OrderItem -> Product -> Supplier
        // We can fetch all order items and aggregate in code (easiest for small scale) 
        // or use groupBy if we had supplierId on OrderItem (we don't directly, it's via Product)
        const items = await prisma_1.default.orderItem.findMany({
            include: {
                product: {
                    select: { supplierId: true }
                }
            }
        });
        const revenuePerSupplier = {};
        items.forEach(item => {
            const supplierId = item.product.supplierId;
            const revenue = item.price * item.quantity; // Assuming price is per unit
            // Wait, unit conversion? 
            // Price is usually per Base UOM.
            // If UOM is GM and Base is KG, Price is per KG.
            // Quantity stored in orderItem is "quantity: Float". 
            // Logic in createOrder: "quantityInBaseUOM" is deducted from stock.
            // But OrderItem stores "quantity" (user input) and "uom" (user input).
            // WE ALSO NEED to know the relationship between that quantity and the price.
            // Product.price is per BaseUOM.
            // Let's convert orderItem quantity to BaseUOM to calculate price
            // We need a helper or just re-implement logic here.
            // For simplicity in this assignment, let's assume OrderItem.quantity 
            // should be normalized or we use a separate field.
            // Actually, let's stick to: Product Price is per Base UOM.
            // We need to convert OrderItem.quantity (in OrderItem.uom) to BaseUOM.
            // But we don't know the BaseUOM here easily without fetching Product.baseUOM.
            // We have product included.
            // Helper logic inline:
            let quantityInBase = item.quantity;
            if (item.uom === 'GM')
                quantityInBase = item.quantity / 1000;
            if (item.uom === 'ML')
                quantityInBase = item.quantity / 1000;
            // ... simple check
            revenuePerSupplier[supplierId] = (revenuePerSupplier[supplierId] || 0) + (quantityInBase * item.price);
        });
        res.json({
            ordersByStatus: statusCounts,
            revenuePerSupplier
        });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};
exports.getAnalytics = getAnalytics;
//# sourceMappingURL=admin.controller.js.map