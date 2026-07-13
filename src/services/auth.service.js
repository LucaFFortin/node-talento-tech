import jwt from 'jsonwebtoken';

const validateCredentials = (email, password) => {
  const validEmail = process.env.ADMIN_EMAIL;
  const validPassword = process.env.ADMIN_PASSWORD;

  return Boolean(email) && Boolean(password) && email === validEmail && password === validPassword;
};

const generateToken = (payload) => {
  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '1h',
  });
};

export default { validateCredentials, generateToken };
