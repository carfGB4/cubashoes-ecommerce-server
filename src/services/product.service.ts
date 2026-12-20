import { randomUUID } from 'node:crypto';
import * as productRepository from '../repositories/product.repository.js';
import type { CatalogPage, ProductRow, UploadedImage } from '../types/domain.js';
import { isRecord, toText } from '../utils/guards.js';
import { httpError } from '../utils/httpError.js';
import { slugify } from '../utils/slugify.js';
import { parseProductPayload, parseProductQuery } from '../validators/product.validator.js';

/* ---------------- Catálogo público ---------------- */

export async function listCatalog(rawQuery: Record<string, unknown>): Promise<CatalogPage> {
  const { filters, orderBy, page, pageSize, offset } = parseProductQuery(rawQuery);
  const { rows, total } = await productRepository.searchActive({ filters, orderBy, limit: pageSize, offset });
  return { products: rows, total, page, pages: Math.ceil(total / pageSize) };
}

export function listBrands(): Promise<string[]> {
  return productRepository.findActiveBrands();
}

export async function getActiveProductBySlug(slug: string): Promise<ProductRow> {
  const product = await productRepository.findActiveBySlug(slug);
  if (!product) throw httpError(404, 'No encontramos ese modelo.');
  return product;
}

/* ---------------- Administración ---------------- */

export function listAllProducts(): Promise<ProductRow[]> {
  return productRepository.findAll();
}

export function createProduct(body: unknown, file: UploadedImage | undefined): Promise<ProductRow> {
  const product = parseProductPayload(body, file);
  const requestedSlug = isRecord(body) ? toText(body.slug) : '';
  const baseSlug = slugify(requestedSlug || product.name) || `modelo-${String(Date.now())}`;
  const slug = `${baseSlug}-${randomUUID().slice(0, 6)}`;
  return productRepository.insert(product, slug);
}

export async function updateProduct(id: string, body: unknown, file: UploadedImage | undefined): Promise<ProductRow> {
  const currentImage = await productRepository.findImageUrlById(id);
  if (currentImage === null) throw httpError(404, 'Producto no encontrado.');

  const product = parseProductPayload(body, file, currentImage);
  const updated = await productRepository.update(id, product);
  if (!updated) throw httpError(404, 'Producto no encontrado.');
  return updated;
}

export async function hideProduct(id: string): Promise<void> {
  const found = await productRepository.deactivate(id);
  if (!found) throw httpError(404, 'Producto no encontrado.');
}
