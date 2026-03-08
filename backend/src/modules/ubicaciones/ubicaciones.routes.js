const router = require('express').Router();
const { query } = require('../../config/database');
const auth = require('../../shared/middlewares/auth');
const { ok, fail } = require('../../shared/utils/response');

router.get('/', auth, async (req, res) => {
  try {
    const result = await query(
      `SELECT u.* FROM ubicaciones u
       JOIN departamentos d ON u.departamento_id = d.id
       WHERE d.tienda_id = $1 AND u.activo = TRUE
       ORDER BY u.nombre`,
      [req.user.tienda_id]
    );
    return ok(res, result.rows);
  } catch (e) {
    return fail(res, e.message);
  }
});

module.exports = router;
