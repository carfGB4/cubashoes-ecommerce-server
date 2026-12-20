export const ORDER_STATUSES = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
export const PRODUCT_CONDITIONS = ['nuevo', 'uso'];
export const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'];
export const MAX_IMAGE_SIZE_BYTES = 8 * 1024 * 1024;
export const PRODUCT_SORTS = {
    featured: 'featured DESC, created_at DESC',
    newest: 'created_at DESC',
    price_asc: 'price ASC',
    price_desc: 'price DESC',
    name_asc: 'name ASC',
};
export const PAGINATION = { defaultLimit: 24, maxLimit: 48 };
export const ORDER_LIMITS = { maxItems: 40, maxQuantityPerItem: 20, adminListSize: 100 };
//# sourceMappingURL=index.js.map