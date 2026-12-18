import { ORDER_LIMITS, ORDER_STATUSES } from '../constants/index.js';
import { httpError } from '../utils/httpError.js';

/** Valida la estructura del pedido (no consulta la base de datos). */
export function parseCreateOrderRequest(body) {
  const { items, shipping } = body || {};

  if (!Array.isArray(items) || items.length === 0 || items.length > ORDER_LIMITS.maxItems) {
    throw httpError(400, 'El carrito no contiene artículos válidos.');
  }

  const filled = (value) => String(value || '').trim();
  if (!shipping || !filled(shipping.name) || !filled(shipping.phone) || !filled(shipping.address)) {
    throw httpError(400, 'Completa nombre, teléfono y dirección de entrega.');
  }

  const normalizedItems = items.map((item) => {
    const productId = String(item.product_id || '');
    const quantity = Number.parseInt(item.quantity, 10);
    const size = String(item.size || '').trim();
    if (!productId || !Number.isInteger(quantity) || quantity < 1 || quantity > ORDER_LIMITS.maxQuantityPerItem) {
      throw httpError(400, 'Hay una cantidad o producto inválido en el carrito.');
    }
    return { productId, quantity, size };
  });

  return { items: normalizedItems, shipping };
}

export function parseOrderStatus(body) {
  const status = String(body?.status || '');
  if (!ORDER_STATUSES.includes(status)) throw httpError(400, 'Estado de pedido no válido.');
  return status;
}
