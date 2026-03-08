const router = require('express').Router();
const { query } = require('../../config/database');
const auth = require('../../shared/middlewares/auth');
const { ok, fail } = require('../../shared/utils/response');

router.get('/', auth, async (req, res) => {
  try {
    const tid = req.user.tienda_id;

    const [total, caducando, mermas, entradas, stockBajo, proxCaducar] = await Promise.all([
      query(`SELECT COUNT(*) as total, COALESCE(SUM(p.stock_actual),0) as unidades
             FROM productos p JOIN departamentos d ON p.departamento_id = d.id
             WHERE d.tienda_id = $1 AND p.activo = TRUE`, [tid]),

      query(`SELECT COUNT(DISTINCT l.producto_id) as total
             FROM lotes l JOIN productos p ON l.producto_id = p.id
             JOIN departamentos d ON p.departamento_id = d.id
             WHERE d.tienda_id = $1 AND l.cantidad > 0 AND l.activo = TRUE
               AND l.fecha_caducidad BETWEEN CURRENT_DATE AND CURRENT_DATE + INTERVAL '3 days'`, [tid]),

      query(`SELECT COUNT(*) as total, COALESCE(SUM(m.cantidad),0) as unidades
             FROM movimientos m JOIN productos p ON m.producto_id = p.id
             JOIN departamentos d ON p.departamento_id = d.id
             WHERE d.tienda_id = $1 AND m.tipo_movimiento = 'MERMA'
               AND m.fecha::date = CURRENT_DATE`, [tid]),

      query(`SELECT COUNT(*) as total, COALESCE(SUM(m.cantidad),0) as unidades
             FROM movimientos m JOIN productos p ON m.producto_id = p.id
             JOIN departamentos d ON p.departamento_id = d.id
             WHERE d.tienda_id = $1 AND m.tipo_movimiento = 'ENTRADA'
               AND m.fecha::date = CURRENT_DATE`, [tid]),

      query(`SELECT COUNT(*) as total FROM productos p
             JOIN departamentos d ON p.departamento_id = d.id
             WHERE d.tienda_id = $1 AND p.activo = TRUE
               AND p.stock_actual <= p.stock_minimo`, [tid]),

      query(`SELECT p.nombre, p.unidad_medida, l.cantidad, l.fecha_caducidad,
                    u.nombre as ubicacion,
                    (l.fecha_caducidad - CURRENT_DATE) as dias
             FROM lotes l
             JOIN productos p ON l.producto_id = p.id
             JOIN departamentos d ON p.departamento_id = d.id
             LEFT JOIN ubicaciones u ON l.ubicacion_id = u.id
             WHERE d.tienda_id = $1 AND l.cantidad > 0 AND l.activo = TRUE
               AND l.fecha_caducidad IS NOT NULL
               AND l.fecha_caducidad <= CURRENT_DATE + INTERVAL '7 days'
             ORDER BY l.fecha_caducidad ASC LIMIT 10`, [tid])
    ]);

    return ok(res, {
      productos_total:  parseInt(total.rows[0].total),
      unidades_totales: parseFloat(total.rows[0].unidades),
      por_caducar:      parseInt(caducando.rows[0].total),
      mermas_hoy:       { total: parseInt(mermas.rows[0].total), unidades: parseFloat(mermas.rows[0].unidades) },
      entradas_hoy:     { total: parseInt(entradas.rows[0].total), unidades: parseFloat(entradas.rows[0].unidades) },
      stock_bajo:       parseInt(stockBajo.rows[0].total),
      proximos_caducar: proxCaducar.rows
    });
  } catch (e) {
    return fail(res, e.message);
  }
});

module.exports = router;
