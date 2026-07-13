// src/middlewares/auth.middleware.js
// Protege rutas verificando el Bearer token recibido en el header Authorization.
// 401 -> no vino token (no autenticado)
// 403 -> vino un token, pero es inválido o expiró (no autorizado)
import jwt from 'jsonwebtoken';

const verifyToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];

  if (!authHeader) {
    return res.status(401).json({ ok: false, message: 'Token no proporcionado' });
  }

  const [scheme, token] = authHeader.split(' ');

  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ ok: false, message: 'Formato de token inválido. Se espera: "Bearer <token>"' });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(403).json({ ok: false, message: 'Token inválido o expirado' });
    }

    req.user = decoded;
    next();
  });
};

export default verifyToken;
