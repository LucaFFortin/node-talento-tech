// src/utils/withTimeout.js
// Acota el tiempo de espera de una promesa (pensado para llamadas a
// Firestore u otros servicios externos). Si no responde a tiempo, rechaza
// con un error marcado como statusCode 500, que errorHandler traduce a la
// respuesta esperada por el Requerimiento de manejo de errores.
const DEFAULT_TIMEOUT_MS = Number(process.env.EXTERNAL_SERVICE_TIMEOUT_MS) || 8000;

export const withTimeout = (promise, ms = DEFAULT_TIMEOUT_MS) => {
  let timeoutId;

  const timeout = new Promise((_, reject) => {
    timeoutId = setTimeout(() => {
      const error = new Error('El servicio externo de datos no respondió a tiempo');
      error.statusCode = 500;
      error.isTimeout = true;
      reject(error);
    }, ms);
  });

  return Promise.race([promise, timeout]).finally(() => clearTimeout(timeoutId));
};
