import * as orderService from '../services/order.service.js';
import { getAuthUserId } from '../utils/request.js';
export async function createOrder(req, res) {
    const body = req.body;
    const order = await orderService.createOrder(getAuthUserId(req), body);
    res.status(201).json({
        order,
        message: '¡Pedido recibido! Te contactaremos para confirmar la entrega.',
    });
}
export async function listMyOrders(req, res) {
    res.json({ orders: await orderService.listUserOrders(getAuthUserId(req)) });
}
//# sourceMappingURL=order.controller.js.map