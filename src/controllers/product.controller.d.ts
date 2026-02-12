import type { Response } from 'express';
import type { AuthRequest } from '../middleware/auth.middleware';
export declare const createProduct: (req: AuthRequest, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const getProducts: (req: AuthRequest, res: Response) => Promise<void>;
export declare const updateStock: (req: AuthRequest, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
//# sourceMappingURL=product.controller.d.ts.map