
import authService from '../services/auth.service.js';

const login = (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ ok: false, message: '"email" y "password" son obligatorios' });
    }

    const isValid = authService.validateCredentials(email, password);

    if (!isValid) {
      return res.status(401).json({ ok: false, message: 'Credenciales inválidas' });
    }

    const token = authService.generateToken({ email });

    res.status(200).json({ ok: true, token: `Bearer ${token}` });
  } catch (error) {
    next(error);
  }
};

export default { login };
