import { Router } from 'express';
import * as adminOrderController from '../controllers/admin.order.controller.js';
import * as adminProductController from '../controllers/admin.product.controller.js';
import { requireAdmin } from '../middlewares/auth.middleware.js';
import { uploadProductImage } from '../middlewares/upload.middleware.js';
const router = Router();
router.use(requireAdmin);
router.get('/products', adminProductController.listProducts);
router.post('/products', uploadProductImage, adminProductController.createProduct);
router.put('/products/:id', uploadProductImage, adminProductController.updateProduct);
router.delete('/products/:id', adminProductController.hideProduct);
router.get('/orders', adminOrderController.listOrders);
router.patch('/orders/:id/status', adminOrderController.updateOrderStatus);
export default router;
//# sourceMappingURL=admin.routes.js.map