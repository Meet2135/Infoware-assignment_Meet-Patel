"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.convertFromStdUnit = exports.convertToStdUnit = void 0;
const client_1 = require("@prisma/client");
const convertToStdUnit = (quantity, uom) => {
    // Base units: KG for weights, LITRE for volumes, PIECE for pieces
    switch (uom) {
        case client_1.UOM.GM:
            return { quantity: quantity / 1000, uom: client_1.UOM.KG };
        case client_1.UOM.ML:
            return { quantity: quantity / 1000, uom: client_1.UOM.LITRE };
        default:
            return { quantity, uom };
    }
};
exports.convertToStdUnit = convertToStdUnit;
const convertFromStdUnit = (quantity, targetUom) => {
    // Assumes input quantity is in the base unit for that type (KG or LITRE)
    switch (targetUom) {
        case client_1.UOM.GM:
            return quantity * 1000;
        case client_1.UOM.ML:
            return quantity * 1000;
        default:
            return quantity;
    }
};
exports.convertFromStdUnit = convertFromStdUnit;
//# sourceMappingURL=uomConverter.js.map