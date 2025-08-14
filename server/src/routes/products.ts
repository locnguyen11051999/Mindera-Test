import express, { Request, Response } from 'express';
 import { ProductsResponse } from '../types';
import { asyncHandler } from '../middleware/errorHandler';
import { ShopifyStorefrontService } from '../services/shopifyStorefrontService';

const router = express.Router();
const shopifyService = new ShopifyStorefrontService();

router.get('/', asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const {
    sortBy = 'created_at',
    sortOrder = 'desc',
    limit = '20',
    after = null
  } = req.query;

  const result = await shopifyService.getProducts({
    sortBy: sortBy as any,
    sortOrder: sortOrder as 'asc' | 'desc',
    limit: parseInt(limit as string),
    after: after as string | null
  });

  const response: ProductsResponse = {
    success: true,
    data: result.products,
    pageInfo: result.pageInfo
  };

  res.json(response);
}));

export default router;
