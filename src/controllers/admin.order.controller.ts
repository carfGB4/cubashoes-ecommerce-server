import type { Request, Response } from 'express';
import * as orderService from '../services/order.service.js';
import { getParam } from '../utils/request.js';

export async function listOrders(_req: Request, res: Response): Promise<void> {
  res.json({ orders: await orderService.listRecentOrders() });
}

export async function updateOrderStatus(req: Request, res: Response): Promise<void> {
  const body: unknown = req.body;
  const order = await orderService.changeOrderStatus(getParam(req, 'id'), body);
  res.json({ order });
}
