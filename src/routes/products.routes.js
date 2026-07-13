// src/routes/products.routes.js
// Se monta en index.js bajo el prefijo "/api/products".
//
// Decisión de diseño: las lecturas (GET) quedan públicas, ya que son las que
// va a consumir la tienda oficial para mostrar el catálogo. Las escrituras
// (crear/actualizar/eliminar) quedan protegidas con verifyToken. Si preferís
// que las lecturas también requieran token, agregalo antes del controlador
// en las líneas GET de más abajo.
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
