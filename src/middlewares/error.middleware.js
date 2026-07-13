export const notFoundHandler = (req, res) => {
  res.status(404).json({
    ok: false,
    message: `Ruta no encontrada: ${req.method} ${req.originalUrl}`,
  });
};

export const errorHandler = (err, req, res, next) => {
  console.error(err);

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
