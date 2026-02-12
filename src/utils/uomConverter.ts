// import { UOM } from '@prisma/client'; // Disabled due to generation issues in this env
export type UOM = 'KG' | 'GM' | 'LITRE' | 'ML' | 'PIECE';

export const convertToStdUnit = (quantity: number, uom: UOM | string): { quantity: number; uom: UOM | string } => {
    if (uom === 'GM') return { quantity: quantity / 1000, uom: 'KG' };
    if (uom === 'ML') return { quantity: quantity / 1000, uom: 'LITRE' };
    return { quantity, uom };
};

export const convertFromStdUnit = (quantity: number, targetUom: UOM | string): number => {
    if (targetUom === 'GM') return quantity * 1000;
    if (targetUom === 'ML') return quantity * 1000;
    return quantity;
};
