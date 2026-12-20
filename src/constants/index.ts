export const ORDER_STATUSES = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'] as const;
export const PRODUCT_CONDITIONS = ['nuevo', 'uso'] as const;
export const ACCEPTED_IMAGE_TYPES: readonly string[] = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'];
export const MAX_IMAGE_SIZE_BYTES = 8 * 1024 * 1024;

export const PRODUCT_SORTS = {
  featured: 'featured DESC, created_at DESC',
  newest: 'created_at DESC',
  price_asc: 'price ASC',
  price_desc: 'price DESC',
  name_asc: 'name ASC',
} as const;

export const PAGINATION = { defaultLimit: 24, maxLimit: 48 } as const;
export const ORDER_LIMITS = { maxItems: 40, maxQuantityPerItem: 20, adminListSize: 100 } as const;
