const router = require('express').Router();
const { query } = require('../../config/database');
const auth = require('../../shared/middlewares/auth');
const { ok, fail } = require('../../shared/utils/response');

router.get('/', auth, async (req, res) => {
  try {
    const { producto_id } = req.query;
    if (!producto_id) return fail(res, 'producto_id requerido', 400);
    const result = await query(
      `SELECT l.*, u.nombre as ubicacion_nombre
       FROM lotes l
       LEFT JOIN ubicaciones u ON l.ubicacion_id = u.id
       WHERE l.producto_id = $1 AND l.cantidad > 0 AND l.activo = TRUE
       ORDER BY l.fecha_caducidad ASC NULLS LAST`,
      [producto_id]
    );
    return ok(res, result.rows);
  } catch (e) {
    return fail(res, e.message);
  }
});

module.exports = router;
