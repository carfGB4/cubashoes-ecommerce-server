import { withTransaction } from '../config/database.js';
import { ORDER_LIMITS } from '../constants/index.js';
import * as orderRepository from '../repositories/order.repository.js';
import * as productRepository from '../repositories/product.repository.js';
import type { AdminOrderRow, CreatedOrderRow, OrderLine, OrderStatusRow, UserOrderRow } from '../types/domain.js';
import { httpError } from '../utils/httpError.js';
import { parseCreateOrderRequest, parseOrderStatus } from '../validators/order.validator.js';

/**
 * Crea un pedido de forma atómica: bloquea los productos, valida stock y tallas,
 * calcula el importe con los precios del servidor y descuenta el inventario.
 */
export async function createOrder(userId: string, body: unknown): Promise<CreatedOrderRow> {
  const { items, shipping } = parseCreateOrderRequest(body);

  return withTransaction(async (client) => {
    const reservedByProduct = new Map<string, number>();
    const lines: OrderLine[] = [];
    let subtotal = 0;

    for (const { productId, quantity, size } of items) {
      const product = await productRepository.lockActiveById(client, productId);
      if (!product) throw httpError(404, 'Uno de los productos ya no está disponible.');

      const alreadyReserved = reservedByProduct.get(product.id) ?? 0;
      if (product.stock < alreadyReserved + quantity) {
        throw httpError(409, `Stock insuficiente para ${product.name}.`);
      }
      reservedByProduct.set(product.id, alreadyReserved + quantity);

      if (size && product.sizes.length > 0 && !product.sizes.includes(size)) {
        throw httpError(400, `La talla ${size} ya no está disponible para ${product.name}.`);
      }

      const unitPrice = Number(product.price);
      subtotal += unitPrice * quantity;
      lines.push({ product, quantity, size, unitPrice });
    }

    const order = await orderRepository.insertOrder(client, { userId, subtotal, shipping });

    for (const line of lines) {
      await orderRepository.insertOrderItem(client, order.id, line);
      await productRepository.decrementStock(client, line.product.id, line.quantity);
    }

    return order;
  });
}

export function listUserOrders(userId: string): Promise<UserOrderRow[]> {
  return orderRepository.findByUser(userId);
}

export function listRecentOrders(): Promise<AdminOrderRow[]> {
  return orderRepository.findRecent(ORDER_LIMITS.adminListSize);
}

export async function changeOrderStatus(id: string, body: unknown): Promise<OrderStatusRow> {
  const status = parseOrderStatus(body);
  const order = await orderRepository.updateStatus(id, status);
  if (!order) throw httpError(404, 'Pedido no encontrado.');
  return order;
}
