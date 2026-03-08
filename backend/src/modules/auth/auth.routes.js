const router = require('express').Router();
const bcrypt = require('bcrypt');
const jwt    = require('jsonwebtoken');
const { query } = require('../../config/database');
const { ok, fail } = require('../../shared/utils/response');

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return fail(res, 'Email y contraseña requeridos', 400);

    const result = await query(
      `SELECT u.*, t.nombre as tienda_nombre
       FROM usuarios u
       JOIN tiendas t ON u.tienda_id = t.id
       WHERE u.email = $1 AND u.activo = TRUE`,
      [email]
    );

    if (!result.rows.length) return fail(res, 'Credenciales incorrectas', 401);

    const user = result.rows[0];
    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) return fail(res, 'Credenciales incorrectas', 401);

    const token = jwt.sign(
      { id: user.id, nombre: user.nombre, email: user.email,
        rol: user.rol, tienda_id: user.tienda_id },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    await query('UPDATE usuarios SET ultimo_acceso = NOW() WHERE id = $1', [user.id]);

    return ok(res, {
      token,
      usuario: { id: user.id, nombre: user.nombre, email: user.email,
                 rol: user.rol, tienda: user.tienda_nombre }
    });
  } catch (e) {
    console.error(e);
    return fail(res, e.message);
  }
});

module.exports = router;
