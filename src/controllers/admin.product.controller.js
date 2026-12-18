import * as productService from '../services/product.service.js';

export async function listProducts(_req, res) {
  res.json({ products: await productService.listAllProducts() });
}

export async function createProduct(req, res) {
  const product = await productService.createProduct(req.body, req.file);
  res.status(201).json({ product });
}

export async function updateProduct(req, res) {
  const product = await productService.updateProduct(req.params.id, req.body, req.file);
  res.json({ product });
}

export async function hideProduct(req, res) {
  await productService.hideProduct(req.params.id);
  res.json({ message: 'Producto ocultado del catálogo.' });
}
