"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const product_controller_1 = require("../controllers/product.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const client_1 = require("@prisma/client");
const router = (0, express_1.Router)();
router.get('/', auth_middleware_1.authenticate, product_controller_1.getProducts);
router.post('/', auth_middleware_1.authenticate, (0, auth_middleware_1.authorize)([client_1.Role.SUPPLIER, client_1.Role.ADMIN]), product_controller_1.createProduct);
router.patch('/:id/stock', auth_middleware_1.authenticate, (0, auth_middleware_1.authorize)([client_1.Role.SUPPLIER, client_1.Role.ADMIN]), product_controller_1.updateStock);
exports.default = router;
//# sourceMappingURL=product.routes.js.map