const jwt = require('jsonwebtoken');
const { fail } = require('../utils/response');

const auth = (req, res, next) => {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return fail(res, 'Token requerido', 401);
  }
  const token = header.split(' ')[1];
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    return fail(res, 'Token inválido o expirado', 401);
  }
};

module.exports = auth;
