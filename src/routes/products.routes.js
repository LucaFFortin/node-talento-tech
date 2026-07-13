import { Router } from 'express';
import productsController from '../controllers/products.controller.js';
import verifyToken from '../middlewares/auth.middleware.js';

const router = Router();

router.get('/', productsController.getProducts);
router.get('/:id', productsController.getProduct);
router.post('/', verifyToken, productsController.createProduct);
router.put('/:id', verifyToken, productsController.updateProduct);
router.delete('/:id', verifyToken, productsController.deleteProduct);

export default router;
