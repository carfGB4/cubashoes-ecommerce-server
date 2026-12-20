import { ORDER_STATUSES, PRODUCT_CONDITIONS, PRODUCT_SORTS } from '../constants/index.js';
import type { OrderStatus, ProductCondition, ProductSort } from '../types/domain.js';

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** Convierte a texto solo valores primitivos; cualquier otra cosa (objeto, null, undefined) es ''. */
export function toText(value: unknown): string {
  if (typeof value === 'string') return value;
  if (typeof value === 'number' || typeof value === 'boolean') return String(value);
  return '';
}

export function isProductSort(value: string): value is ProductSort {
  return Object.hasOwn(PRODUCT_SORTS, value);
}

export function isOrderStatus(value: string): value is OrderStatus {
  return (ORDER_STATUSES as readonly string[]).includes(value);
}

export function isProductCondition(value: string): value is ProductCondition {
  return (PRODUCT_CONDITIONS as readonly string[]).includes(value);
}
