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
