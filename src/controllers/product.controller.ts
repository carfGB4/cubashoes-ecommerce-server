import type { Request, Response } from 'express';
import * as productService from '../services/product.service.js';
import { getParam } from '../utils/request.js';

export async function listBrands(_req: Request, res: Response): Promise<void> {
  res.json({ brands: await productService.listBrands() });
}

export async function listProducts(req: Request, res: Response): Promise<void> {
  res.json(await productService.listCatalog(req.query));
}

export async function getProduct(req: Request, res: Response): Promise<void> {
  res.json({ product: await productService.getActiveProductBySlug(getParam(req, 'slug')) });
}
