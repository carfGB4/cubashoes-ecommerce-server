import type { Request, Response } from 'express';
import * as orderService from '../services/order.service.js';
import { getAuthUserId } from '../utils/request.js';

export async function createOrder(req: Request, res: Response): Promise<void> {
  const body: unknown = req.body;
  const order = await orderService.createOrder(getAuthUserId(req), body);
  res.status(201).json({
    order,
    message: '¡Pedido recibido! Te contactaremos para confirmar la entrega.',
  });
}

export async function listMyOrders(req: Request, res: Response): Promise<void> {
  res.json({ orders: await orderService.listUserOrders(getAuthUserId(req)) });
}
