import { randomUUID } from 'node:crypto';
import * as productRepository from '../repositories/product.repository.js';
import { parseProductPayload, parseProductQuery } from '../validators/product.validator.js';
import { httpError } from '../utils/httpError.js';
import { slugify } from '../utils/slugify.js';

/* ---------------- Catálogo público ---------------- */

export async function listCatalog(rawQuery) {
  const { filters, orderBy, page, pageSize, offset } = parseProductQuery(rawQuery);
  const { rows, total } = await productRepository.searchActive({ filters, orderBy, limit: pageSize, offset });
  return { products: rows, total, page, pages: Math.ceil(total / pageSize) };
}

export function listBrands() {
  return productRepository.findActiveBrands();
}

export async function getActiveProductBySlug(slug) {
  const product = await productRepository.findActiveBySlug(slug);
  if (!product) throw httpError(404, 'No encontramos ese modelo.');
  return product;
}

/* ---------------- Administración ---------------- */

export function listAllProducts() {
  return productRepository.findAll();
}

export function createProduct(body, file) {
  const product = parseProductPayload(body, file);
  const baseSlug = slugify(body.slug || product.name) || `modelo-${Date.now()}`;
  const slug = `${baseSlug}-${randomUUID().slice(0, 6)}`;
  return productRepository.insert(product, slug);
}

export async function updateProduct(id, body, file) {
  const currentImage = await productRepository.findImageUrlById(id);
  if (currentImage === null) throw httpError(404, 'Producto no encontrado.');

  const product = parseProductPayload(body, file, currentImage);
  return productRepository.update(id, product);
}

export async function hideProduct(id) {
  const found = await productRepository.deactivate(id);
  if (!found) throw httpError(404, 'Producto no encontrado.');
}
