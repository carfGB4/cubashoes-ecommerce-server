import { PAGINATION, PRODUCT_SORTS } from '../constants/index.js';
import { isProductCondition, isProductSort, isRecord, toText } from '../utils/guards.js';
import { httpError } from '../utils/httpError.js';
import { parseStringArray } from '../utils/parsers.js';
/** Un query param de Express puede ser string, array u objeto; solo aceptamos string. */
const queryText = (value) => (typeof value === 'string' ? value : '');
const toPrice = (value) => value !== '' && Number.isFinite(Number(value)) ? Number(value) : null;
/** Normaliza y valida los query params del catálogo público. */
export function parseProductQuery(query) {
    const sort = queryText(query.sort) || 'featured';
    const page = Math.max(1, Number.parseInt(queryText(query.page) || '1', 10) || 1);
    const pageSize = Math.min(PAGINATION.maxLimit, Math.max(1, Number.parseInt(queryText(query.limit) || '24', 10) || PAGINATION.defaultLimit));
    return {
        filters: {
            search: queryText(query.q).trim(),
            brand: queryText(query.brand),
            condition: queryText(query.condition),
            category: queryText(query.category),
            size: queryText(query.size),
            minPrice: toPrice(queryText(query.minPrice)),
            maxPrice: toPrice(queryText(query.maxPrice)),
        },
        orderBy: isProductSort(sort) ? PRODUCT_SORTS[sort] : PRODUCT_SORTS.featured,
        page,
        pageSize,
        offset: (page - 1) * pageSize,
    };
}
/** Valida el body (JSON o multipart) del formulario de producto del panel admin. */
export function parseProductPayload(body, file, existingImage = '') {
    const data = isRecord(body) ? body : {};
    const name = toText(data.name).trim();
    const brand = toText(data.brand).trim();
    const category = toText(data.category).trim();
    const condition = toText(data.condition).trim().toLowerCase();
    const price = Number(data.price);
    const stock = Number.parseInt(toText(data.stock), 10);
    const imageUrl = file ? `/uploads/${file.filename}` : (toText(data.image_url) || existingImage).trim();
    if (!name || !brand || !category)
        throw httpError(400, 'Completa el nombre, la marca y la categoría.');
    if (!Number.isFinite(price) || price <= 0)
        throw httpError(400, 'El precio debe ser mayor que cero.');
    if (!Number.isInteger(stock) || stock < 0)
        throw httpError(400, 'El stock debe ser un entero igual o mayor que cero.');
    if (!isProductCondition(condition))
        throw httpError(400, 'El estado debe ser nuevo o uso.');
    if (!imageUrl)
        throw httpError(400, 'Añade una fotografía o una URL de imagen.');
    if (!file && !/^(https?:\/\/|\/uploads\/)/.test(imageUrl)) {
        throw httpError(400, 'La URL de imagen debe ser HTTP, HTTPS o una imagen subida a CubaShoes.');
    }
    const compareAtPrice = data.compare_at_price === '' || data.compare_at_price == null
        ? null
        : Number(data.compare_at_price);
    if (compareAtPrice !== null && (!Number.isFinite(compareAtPrice) || compareAtPrice < price)) {
        throw httpError(400, 'El precio anterior debe ser mayor o igual que el precio actual.');
    }
    return {
        name,
        brand,
        category,
        condition,
        description: toText(data.description).trim(),
        price,
        compareAtPrice,
        stock,
        sizes: parseStringArray(data.sizes),
        colors: parseStringArray(data.colors),
        imageUrl,
        featured: data.featured === true || data.featured === 'true',
        active: data.active == null ? true : data.active !== false && data.active !== 'false',
    };
}
//# sourceMappingURL=product.validator.js.map