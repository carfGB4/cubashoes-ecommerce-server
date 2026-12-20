import { Router } from 'express';
import adminRoutes from './admin.routes.js';
import healthRoutes from './health.routes.js';
import metaRoutes from './meta.routes.js';
import orderRoutes from './order.routes.js';
import productRoutes from './product.routes.js';
const router = Router();
router.use('/health', healthRoutes);
router.use('/meta', metaRoutes);
router.use('/products', productRoutes);
router.use('/orders', orderRoutes);
router.use('/admin', adminRoutes);
export default router;
//# sourceMappingURL=index.js.map