import { UOM } from '@prisma/client';
export declare const convertToStdUnit: (quantity: number, uom: UOM) => {
    quantity: number;
    uom: UOM;
};
export declare const convertFromStdUnit: (quantity: number, targetUom: UOM) => number;
//# sourceMappingURL=uomConverter.d.ts.map