import type { PoolClient } from 'pg';
import { query } from '../config/database.js';
import type {
  AdminOrderRow, CreatedOrderRow, OrderLine, OrderStatus, OrderStatusRow, ShippingAddress, UserOrderRow,
} from '../types/domain.js';

interface NewOrder {
  userId: string;
  subtotal: number;
  shipping: ShippingAddress;
}

export async function insertOrder(client: PoolClient, { userId, subtotal, shipping }: NewOrder): Promise<CreatedOrderRow> {
  const { rows } = await client.query<CreatedOrderRow>(
    `INSERT INTO orders (clerk_user_id, status, subtotal, total, shipping_address)
     VALUES ($1, 'pending', $2, $2, $3::jsonb) RETURNING id, status, total, created_at`,
    [userId, subtotal.toFixed(2), JSON.stringify(shipping)],
  );
  const created = rows[0];
  if (!created) throw new Error('El INSERT de pedido no devolvió ninguna fila.');
  return created;
}

export async function insertOrderItem(client: PoolClient, orderId: string, line: OrderLine): Promise<void> {
  await client.query(
    `INSERT INTO order_items
      (order_id, product_id, product_name, product_image, selected_size, unit_price, quantity)
     VALUES ($1, $2, $3, $4, $5, $6, $7)`,
    [orderId, line.product.id, line.product.name, line.product.image_url, line.size, line.unitPrice, line.quantity],
  );
}

export async function findByUser(userId: string): Promise<UserOrderRow[]> {
  const { rows } = await query<UserOrderRow>(
    `SELECT o.id, o.status, o.total, o.shipping_address, o.created_at,
            COALESCE(json_agg(json_build_object(
              'product_name', oi.product_name, 'product_image', oi.product_image,
              'selected_size', oi.selected_size, 'unit_price', oi.unit_price, 'quantity', oi.quantity
            )) FILTER (WHERE oi.id IS NOT NULL), '[]') AS items
       FROM orders o LEFT JOIN order_items oi ON oi.order_id = o.id
      WHERE o.clerk_user_id = $1 GROUP BY o.id ORDER BY o.created_at DESC`,
    [userId],
  );
  return rows;
}

export async function findRecent(limit: number): Promise<AdminOrderRow[]> {
  const { rows } = await query<AdminOrderRow>(
    `SELECT o.id, o.clerk_user_id, o.status, o.subtotal, o.total, o.shipping_address, o.created_at,
            COALESCE(json_agg(json_build_object(
              'product_name', oi.product_name, 'selected_size', oi.selected_size,
              'unit_price', oi.unit_price, 'quantity', oi.quantity
            )) FILTER (WHERE oi.id IS NOT NULL), '[]') AS items
       FROM orders o LEFT JOIN order_items oi ON oi.order_id = o.id
      GROUP BY o.id ORDER BY o.created_at DESC LIMIT $1`,
    [limit],
  );
  return rows;
}

export async function updateStatus(id: string, status: OrderStatus): Promise<OrderStatusRow | null> {
  const { rows } = await query<OrderStatusRow>(
    'UPDATE orders SET status=$1, updated_at=NOW() WHERE id=$2 RETURNING id,status',
    [status, id],
  );
  return rows[0] ?? null;
}
