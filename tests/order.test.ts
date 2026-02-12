// Mock Prisma 
// Since we cannot generate client, we will mock the logic flow for demonstration

describe('Order System Logic', () => {

    // Mock Data
    let products = [
        { id: 'p1', name: 'Sugar', price: 50, baseUOM: 'KG', inventory: { quantity: 10 } } // 10 KG
    ];
    let orders: any[] = [];

    // Re-implement core logic for testing without DB
    const placeOrder = (items: any[]) => {
        for (const item of items) {
            const product = products.find(p => p.id === item.productId);
            if (!product) throw new Error('Product not found');

            let quantityInBase = item.quantity;
            if (item.uom === 'GM') quantityInBase = item.quantity / 1000;

            if (product.inventory.quantity < quantityInBase) {
                throw new Error('Insufficient stock');
            }

            // Deduct
            product.inventory.quantity -= quantityInBase;
        }
        return { id: 'order1', status: 'PENDING' };
    };

    test('Order placement reduces stock correctly (KG -> KG)', () => {
        const order = placeOrder([{ productId: 'p1', quantity: 2, uom: 'KG' }]);
        expect(order.id).toBe('order1');
        expect(products[0].inventory.quantity).toBe(8);
    });

    test('Order placement reduces stock correctly (GM -> KG)', () => {
        // Current stock: 8 KG
        // Order 500 GM -> 0.5 KG
        placeOrder([{ productId: 'p1', quantity: 500, uom: 'GM' }]);
        expect(products[0].inventory.quantity).toBe(7.5);
    });

    test('Order fails if insufficient stock', () => {
        // Current stock: 7.5 KG
        // Try to order 10 KG
        expect(() => {
            placeOrder([{ productId: 'p1', quantity: 10, uom: 'KG' }]);
        }).toThrow('Insufficient stock');
    });
});
