import * as orderService from '../services/order.service.js';

export async function listOrders(_req, res) {
  res.json({ orders: await orderService.listRecentOrders() });
}

export async function updateOrderStatus(req, res) {
  const order = await orderService.changeOrderStatus(req.params.id, req.body);
  res.json({ order });
}
