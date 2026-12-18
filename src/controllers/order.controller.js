import * as orderService from '../services/order.service.js';

export async function createOrder(req, res) {
  const order = await orderService.createOrder(req.authUserId, req.body);
  res.status(201).json({
    order,
    message: '¡Pedido recibido! Te contactaremos para confirmar la entrega.',
  });
}

export async function listMyOrders(req, res) {
  res.json({ orders: await orderService.listUserOrders(req.authUserId) });
}
