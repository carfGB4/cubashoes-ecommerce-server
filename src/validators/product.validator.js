import { PAGINATION, PRODUCT_CONDITIONS, PRODUCT_SORTS } from '../constants/index.js';
import { httpError } from '../utils/httpError.js';
import { parseStringArray } from '../utils/parsers.js';

/** Normaliza y valida los query params del catálogo público. */
export function parseProductQuery(query) {
  const {
    q = '', brand = '', condition = '', category = '', size = '',
    minPrice = '', maxPrice = '', sort = 'featured', page = '1', limit = '24',
  } = query;

  const toPrice = (value) => (value !== '' && Number.isFinite(Number(value)) ? Number(value) : null);
  const currentPage = Math.max(1, Number.parseInt(page, 10) || 1);
  const pageSize = Math.min(
    PAGINATION.maxLimit,
    Math.max(1, Number.parseInt(limit, 10) || PAGINATION.defaultLimit),
  );

  return {
    filters: {
      search: typeof q === 'string' ? q.trim() : '',
      brand, condition, category, size,
      minPrice: toPrice(minPrice),
      maxPrice: toPrice(maxPrice),
    },
    orderBy: PRODUCT_SORTS[sort] || PRODUCT_SORTS.featured,
    page: currentPage,
    pageSize,
    offset: (currentPage - 1) * pageSize,
  };
}

/** Valida el body (JSON o multipart) del formulario de producto del panel admin. */
export function parseProductPayload(body, file, existingImage = '') {
  const name = String(body.name || '').trim();
  const brand = String(body.brand || '').trim();
  const category = String(body.category || '').trim();
  const condition = String(body.condition || '').trim().toLowerCase();
  const price = Number(body.price);
  const stock = Number.parseInt(body.stock, 10);
  const imageUrl = file ? `/uploads/${file.filename}` : String(body.image_url || existingImage || '').trim();

  if (!name || !brand || !category) throw httpError(400, 'Completa el nombre, la marca y la categoría.');
  if (!Number.isFinite(price) || price <= 0) throw httpError(400, 'El precio debe ser mayor que cero.');
  if (!Number.isInteger(stock) || stock < 0) throw httpError(400, 'El stock debe ser un entero igual o mayor que cero.');
  if (!PRODUCT_CONDITIONS.includes(condition)) throw httpError(400, 'El estado debe ser nuevo o uso.');
  if (!imageUrl) throw httpError(400, 'Añade una fotografía o una URL de imagen.');
  if (!file && !/^(https?:\/\/|\/uploads\/)/.test(imageUrl)) {
    throw httpError(400, 'La URL de imagen debe ser HTTP, HTTPS o una imagen subida a CubaShoes.');
  }

  const compareAtPrice = body.compare_at_price === '' || body.compare_at_price == null
    ? null
    : Number(body.compare_at_price);
  if (compareAtPrice != null && (!Number.isFinite(compareAtPrice) || compareAtPrice < price)) {
    throw httpError(400, 'El precio anterior debe ser mayor o igual que el precio actual.');
  }

  return {
    name,
    brand,
    category,
    condition,
    description: String(body.description || '').trim(),
    price,
    compareAtPrice,
    stock,
    sizes: parseStringArray(body.sizes),
    colors: parseStringArray(body.colors),
    imageUrl,
    featured: String(body.featured) === 'true' || body.featured === true,
    active: body.active == null ? true : String(body.active) !== 'false',
  };
}
