import { query } from '../config/database.js';
export async function insertOrder(client, { userId, subtotal, shipping }) {
    const { rows } = await client.query(`INSERT INTO orders (clerk_user_id, status, subtotal, total, shipping_address)
     VALUES ($1, 'pending', $2, $2, $3::jsonb) RETURNING id, status, total, created_at`, [userId, subtotal.toFixed(2), JSON.stringify(shipping)]);
    const created = rows[0];
    if (!created)
        throw new Error('El INSERT de pedido no devolvió ninguna fila.');
    return created;
}
export async function insertOrderItem(client, orderId, line) {
    await client.query(`INSERT INTO order_items
      (order_id, product_id, product_name, product_image, selected_size, unit_price, quantity)
     VALUES ($1, $2, $3, $4, $5, $6, $7)`, [orderId, line.product.id, line.product.name, line.product.image_url, line.size, line.unitPrice, line.quantity]);
}
export async function findByUser(userId) {
    const { rows } = await query(`SELECT o.id, o.status, o.total, o.shipping_address, o.created_at,
            COALESCE(json_agg(json_build_object(
              'product_name', oi.product_name, 'product_image', oi.product_image,
              'selected_size', oi.selected_size, 'unit_price', oi.unit_price, 'quantity', oi.quantity
            )) FILTER (WHERE oi.id IS NOT NULL), '[]') AS items
       FROM orders o LEFT JOIN order_items oi ON oi.order_id = o.id
      WHERE o.clerk_user_id = $1 GROUP BY o.id ORDER BY o.created_at DESC`, [userId]);
    return rows;
}
export async function findRecent(limit) {
    const { rows } = await query(`SELECT o.id, o.clerk_user_id, o.status, o.subtotal, o.total, o.shipping_address, o.created_at,
            COALESCE(json_agg(json_build_object(
              'product_name', oi.product_name, 'selected_size', oi.selected_size,
              'unit_price', oi.unit_price, 'quantity', oi.quantity
            )) FILTER (WHERE oi.id IS NOT NULL), '[]') AS items
       FROM orders o LEFT JOIN order_items oi ON oi.order_id = o.id
      GROUP BY o.id ORDER BY o.created_at DESC LIMIT $1`, [limit]);
    return rows;
}
export async function updateStatus(id, status) {
    const { rows } = await query('UPDATE orders SET status=$1, updated_at=NOW() WHERE id=$2 RETURNING id,status', [status, id]);
    return rows[0] ?? null;
}
//# sourceMappingURL=order.repository.js.map