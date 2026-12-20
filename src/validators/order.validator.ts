import { ORDER_LIMITS } from '../constants/index.js';
import type { CreateOrderRequest, OrderItemInput, OrderStatus, ShippingAddress } from '../types/domain.js';
import { isOrderStatus, isRecord, toText } from '../utils/guards.js';
import { httpError } from '../utils/httpError.js';

function parseShipping(value: unknown): ShippingAddress {
  const data = isRecord(value) ? value : null;
  if (!data || !toText(data.name).trim() || !toText(data.phone).trim() || !toText(data.address).trim()) {
    throw httpError(400, 'Completa nombre, teléfono y dirección de entrega.');
  }
  return {
    name: toText(data.name),
    phone: toText(data.phone),
    address: toText(data.address),
    notes: toText(data.notes),
  };
}

function parseItem(value: unknown): OrderItemInput {
  const data = isRecord(value) ? value : {};
  const productId = toText(data.product_id);
  const quantity = Number.parseInt(toText(data.quantity), 10);
  const size = toText(data.size).trim();

  if (!productId || !Number.isInteger(quantity) || quantity < 1 || quantity > ORDER_LIMITS.maxQuantityPerItem) {
    throw httpError(400, 'Hay una cantidad o producto inválido en el carrito.');
  }
  return { productId, quantity, size };
}

/** Valida la estructura del pedido (no consulta la base de datos). */
export function parseCreateOrderRequest(body: unknown): CreateOrderRequest {
  const data = isRecord(body) ? body : {};
  const { items, shipping } = data;

  if (!Array.isArray(items) || items.length === 0 || items.length > ORDER_LIMITS.maxItems) {
    throw httpError(400, 'El carrito no contiene artículos válidos.');
  }

  const rawItems: unknown[] = items;
  const parsedShipping = parseShipping(shipping);
  return { items: rawItems.map(parseItem), shipping: parsedShipping };
}

export function parseOrderStatus(body: unknown): OrderStatus {
  const status = isRecord(body) ? toText(body.status) : '';
  if (!isOrderStatus(status)) throw httpError(400, 'Estado de pedido no válido.');
  return status;
}
