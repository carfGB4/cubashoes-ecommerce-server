import * as productService from '../services/product.service.js';
import { getParam } from '../utils/request.js';
export async function listProducts(_req, res) {
    res.json({ products: await productService.listAllProducts() });
}
export async function createProduct(req, res) {
    const body = req.body;
    const product = await productService.createProduct(body, req.file);
    res.status(201).json({ product });
}
export async function updateProduct(req, res) {
    const body = req.body;
    const product = await productService.updateProduct(getParam(req, 'id'), body, req.file);
    res.json({ product });
}
export async function hideProduct(req, res) {
    await productService.hideProduct(getParam(req, 'id'));
    res.json({ message: 'Producto ocultado del catálogo.' });
}
//# sourceMappingURL=admin.product.controller.js.map