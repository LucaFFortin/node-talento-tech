// Capa de controladores: recibe el request, valida lo básico, delega en el
// servicio correspondiente y arma la respuesta HTTP.
import productsService from '../services/products.service.js';

const getProducts = async (req, res, next) => {
  try {
    const products = await productsService.getAllProducts();
    res.status(200).json({ ok: true, data: products });
  } catch (error) {
    next(error);
  }
};

const getProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const product = await productsService.getProductById(id);

    if (!product) {
      return res.status(404).json({ ok: false, message: `Producto con id "${id}" no encontrado` });
    }

    res.status(200).json({ ok: true, data: product });
  } catch (error) {
    next(error);
  }
};

const createProduct = async (req, res, next) => {
  try {
    const { nombre, descripcion, precio, stock, categoria } = req.body;

    if (!nombre || precio === undefined || precio === null) {
      return res.status(400).json({
        ok: false,
        message: 'Faltan campos obligatorios: "nombre" y "precio" son requeridos',
      });
    }

    if (typeof precio !== 'number' || precio < 0) {
      return res.status(400).json({ ok: false, message: '"precio" debe ser un número mayor o igual a 0' });
    }

    const newProduct = await productsService.createProduct({
      nombre,
      descripcion: descripcion ?? '',
      precio,
      stock: stock ?? 0,
      categoria: categoria ?? 'general',
    });

    res.status(201).json({ ok: true, data: newProduct });
  } catch (error) {
    next(error);
  }
};

const updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { nombre, descripcion, precio, stock, categoria } = req.body;

    if (precio !== undefined && (typeof precio !== 'number' || precio < 0)) {
      return res.status(400).json({ ok: false, message: '"precio" debe ser un número mayor o igual a 0' });
    }

    const camposActualizados = Object.fromEntries(
      Object.entries({ nombre, descripcion, precio, stock, categoria }).filter(
        ([, value]) => value !== undefined
      )
    );

    if (Object.keys(camposActualizados).length === 0) {
      return res.status(400).json({ ok: false, message: 'No se enviaron campos para actualizar' });
    }

    const updated = await productsService.updateProduct(id, camposActualizados);

    if (!updated) {
      return res.status(404).json({ ok: false, message: `Producto con id "${id}" no encontrado` });
    }

    res.status(200).json({ ok: true, data: updated });
  } catch (error) {
    next(error);
  }
};

const deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deleted = await productsService.deleteProduct(id);

    if (!deleted) {
      return res.status(404).json({ ok: false, message: `Producto con id "${id}" no encontrado` });
    }

    res.status(200).json({ ok: true, message: 'Producto eliminado correctamente', data: deleted });
  } catch (error) {
    next(error);
  }
};

export default { getProducts, getProduct, createProduct, updateProduct, deleteProduct };
