import type { Request, Response } from 'express';
import * as productService from '../services/product.service.js';
import { getParam } from '../utils/request.js';

export async function listProducts(_req: Request, res: Response): Promise<void> {
  res.json({ products: await productService.listAllProducts() });
}

export async function createProduct(req: Request, res: Response): Promise<void> {
  const body: unknown = req.body;
  const product = await productService.createProduct(body, req.file);
  res.status(201).json({ product });
}

export async function updateProduct(req: Request, res: Response): Promise<void> {
  const body: unknown = req.body;
  const product = await productService.updateProduct(getParam(req, 'id'), body, req.file);
  res.json({ product });
}

export async function hideProduct(req: Request, res: Response): Promise<void> {
  await productService.hideProduct(getParam(req, 'id'));
  res.json({ message: 'Producto ocultado del catálogo.' });
}
