const router = require('express').Router();
const { query } = require('../../config/database');
const auth = require('../../shared/middlewares/auth');
const { ok, fail } = require('../../shared/utils/response');

router.get('/', auth, async (req, res) => {
  try {
    const result = await query(
      `SELECT * FROM vista_alertas
       WHERE departamento_id IN (
         SELECT id FROM departamentos WHERE tienda_id = $1
       )
       ORDER BY dias_para_caducar ASC NULLS LAST`,
      [req.user.tienda_id]
    );
    return ok(res, result.rows);
  } catch (e) {
    return fail(res, e.message);
  }
});

module.exports = router;
