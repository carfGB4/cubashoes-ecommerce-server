import * as orderService from '../services/order.service.js';
import { getParam } from '../utils/request.js';
export async function listOrders(_req, res) {
    res.json({ orders: await orderService.listRecentOrders() });
}
export async function updateOrderStatus(req, res) {
    const body = req.body;
    const order = await orderService.changeOrderStatus(getParam(req, 'id'), body);
    res.json({ order });
}
//# sourceMappingURL=admin.order.controller.js.map