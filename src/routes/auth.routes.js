// src/routes/auth.routes.js
// Se monta en index.js bajo el prefijo "/auth".
import { Router } from 'express';
import authController from '../controllers/auth.controller.js';

const router = Router();

router.post('/login', authController.login);

export default router;
