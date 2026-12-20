import { Router } from 'express';
import * as productController from '../controllers/product.controller.js';
const router = Router();
router.get('/', productController.listBrands);
export default router;
//# sourceMappingURL=meta.routes.js.map