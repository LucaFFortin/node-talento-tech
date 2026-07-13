// src/middlewares/error.middleware.js

// Se registra después de todas las rutas: si una petición llegó hasta acá
// es porque ninguna ruta definida la manejó -> 404.
export const notFoundHandler = (req, res) => {
  res.status(404).json({
    ok: false,
    message: `Ruta no encontrada: ${req.method} ${req.originalUrl}`,
  });
};

// Manejador de errores centralizado. Se registra al final de todo con 4
// parámetros (err, req, res, next), que es lo que Express usa para
// reconocerlo como error handler.
export const errorHandler = (err, req, res, next) => {
  console.error(err);

  // Errores que vienen del SDK de Firebase (por ejemplo, el servicio de
  // datos en la nube no responde) se traducen a 500, según lo pedido.
  const esErrorDeFirebase = err?.name === 'FirebaseError' || err?.code === 'unavailable';

  if (esErrorDeFirebase) {
    return res.status(500).json({
      ok: false,
      message: 'El servicio externo de datos no respondió. Intentá nuevamente más tarde.',
    });
  }

  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    ok: false,
    message: err.message || 'Error interno del servidor',
  });
};
