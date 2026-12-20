import { Router } from 'express';
import * as orderController from '../controllers/order.controller.js';
import { requireUser } from '../middlewares/auth.middleware.js';
const router = Router();
router.use(requireUser);
router.post('/', orderController.createOrder);
router.get('/mine', orderController.listMyOrders);
export default router;
//# sourceMappingURL=order.routes.js.map