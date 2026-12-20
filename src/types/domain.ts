import type { ORDER_STATUSES, PRODUCT_CONDITIONS, PRODUCT_SORTS } from '../constants/index.js';

export type OrderStatus = (typeof ORDER_STATUSES)[number];
export type ProductCondition = (typeof PRODUCT_CONDITIONS)[number];
export type ProductSort = keyof typeof PRODUCT_SORTS;

/**
 * Fila de `products`. El driver `pg` devuelve NUMERIC como `string`
 * y TIMESTAMPTZ como `Date`.
 */
export interface ProductRow {
  id: string;
  name: string;
  slug: string;
  brand: string;
  category: string;
  condition: ProductCondition;
  description: string;
  price: string;
  compare_at_price: string | null;
  stock: number;
  sizes: string[];
  colors: string[];
  image_url: string;
  featured: boolean;
  active: boolean;
  created_at: Date;
  updated_at: Date;
}

/** Columnas que expone el catálogo público. */
export type CatalogProductRow = Omit<ProductRow, 'active' | 'updated_at'>;

/** Columnas leídas con `SELECT ... FOR UPDATE` al crear un pedido. */
export type LockedProductRow = Pick<ProductRow, 'id' | 'name' | 'price' | 'stock' | 'sizes' | 'image_url'>;

/** Datos ya validados para insertar o actualizar un producto. */
export interface ProductInput {
  name: string;
  brand: string;
  category: string;
  condition: ProductCondition;
  description: string;
  price: number;
  compareAtPrice: number | null;
  stock: number;
  sizes: string[];
  colors: string[];
  imageUrl: string;
  featured: boolean;
  active: boolean;
}

export interface CatalogFilters {
  search: string;
  brand: string;
  condition: string;
  category: string;
  size: string;
  minPrice: number | null;
  maxPrice: number | null;
}

export interface ProductQuery {
  filters: CatalogFilters;
  orderBy: string;
  page: number;
  pageSize: number;
  offset: number;
}

export interface CatalogPage {
  products: CatalogProductRow[];
  total: number;
  page: number;
  pages: number;
}

/** Imagen subida con multer (solo lo que el dominio necesita saber). */
export interface UploadedImage {
  filename: string;
}

export interface ShippingAddress {
  name: string;
  phone: string;
  address: string;
  notes?: string;
}

export interface OrderItemInput {
  productId: string;
  quantity: number;
  size: string;
}

export interface CreateOrderRequest {
  items: OrderItemInput[];
  shipping: ShippingAddress;
}

export interface OrderLine {
  product: LockedProductRow;
  quantity: number;
  size: string;
  unitPrice: number;
}

export interface CreatedOrderRow {
  id: string;
  status: OrderStatus;
  total: string;
  created_at: Date;
}

export interface UserOrderItem {
  product_name: string;
  product_image: string;
  selected_size: string;
  unit_price: number;
  quantity: number;
}

export interface UserOrderRow {
  id: string;
  status: OrderStatus;
  total: string;
  shipping_address: Partial<ShippingAddress>;
  created_at: Date;
  items: UserOrderItem[];
}

export type AdminOrderItem = Omit<UserOrderItem, 'product_image'>;

export interface AdminOrderRow extends Omit<UserOrderRow, 'items'> {
  clerk_user_id: string;
  subtotal: string;
  items: AdminOrderItem[];
}

export interface OrderStatusRow {
  id: string;
  status: OrderStatus;
}
