import { convertToStdUnit } from '../src/utils/uomConverter';

// Mock UOM enum since Prisma client might not be generated
const UOM = {
    KG: 'KG',
    GM: 'GM',
    LITRE: 'LITRE',
    ML: 'ML',
    PIECE: 'PIECE'
} as any;

describe('UOM Converter', () => {
    test('converts GM to KG', () => {
        const result = convertToStdUnit(1500, UOM.GM);
        expect(result).toEqual({ quantity: 1.5, uom: 'KG' });
    });

    test('converts ML to LITRE', () => {
        const result = convertToStdUnit(500, UOM.ML);
        expect(result).toEqual({ quantity: 0.5, uom: 'LITRE' });
    });

    test('returns original for standard units', () => {
        const result = convertToStdUnit(1, UOM.KG);
        expect(result).toEqual({ quantity: 1, uom: 'KG' });
    });
});
