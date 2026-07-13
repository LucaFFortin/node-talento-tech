import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';

import productsRoutes from './src/routes/products.routes.js';
import authRoutes from './src/routes/auth.routes.js';
import { notFoundHandler, errorHandler } from './src/middlewares/error.middleware.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));
app.use(bodyParser.json());

app.use('/api/products', productsRoutes);
app.use('/auth', authRoutes);

app.get('/', (req, res) => {
  res.status(200).json({ ok: true, message: 'TechLab Productos API Funcionando' });
});

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
});
