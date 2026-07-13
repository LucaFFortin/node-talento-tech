// src/services/products.service.js
// Capa de servicios: contiene la lógica de negocio y es el puente entre
// los controladores (HTTP) y los modelos (acceso a datos).
import productsModel from '../models/products.model.js';

const getAllProducts = async () => {
  return productsModel.getAll();
};

const getProductById = async (id) => {
  return productsModel.getById(id);
};

const createProduct = async (productData) => {
  return productsModel.create(productData);
};

// BONUS: no está listado explícitamente en el Requerimiento #4, pero la
// premisa del proyecto pide poder "Actualizar" productos. Ver README.
const updateProduct = async (id, productData) => {
  const existing = await productsModel.getById(id);
  if (!existing) return null;

  return productsModel.update(id, productData);
};

const deleteProduct = async (id) => {
  const existing = await productsModel.getById(id);
  if (!existing) return null;

  await productsModel.remove(id);
  return existing;
};

export default {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
