import * as productService from '../services/product.service.js';

export async function listBrands(_req, res) {
  res.json({ brands: await productService.listBrands() });
}

export async function listProducts(req, res) {
  res.json(await productService.listCatalog(req.query));
}

export async function getProduct(req, res) {
  res.json({ product: await productService.getActiveProductBySlug(req.params.slug) });
}
