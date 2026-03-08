const router = require('express').Router();
const { pool, query } = require('../../config/database');
const auth = require('../../shared/middlewares/auth');
const { ok, fail } = require('../../shared/utils/response');

// ENTRADA
router.post('/entrada', auth, async (req, res) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const { producto_id, cantidad, presentacion_id,
            ubicacion_destino, fecha_caducidad, costo_unitario, motivo } = req.body;

    let cantidadReal = parseFloat(cantidad);
    let cantidadCajas = null;

    if (presentacion_id) {
      const p = await client.query(
        'SELECT unidades_equivalentes FROM presentaciones WHERE id = $1',
        [presentacion_id]
      );
      if (p.rows.length) {
        cantidadCajas = cantidadReal;
        cantidadReal  = cantidadReal * parseFloat(p.rows[0].unidades_equivalentes);
      }
    }

    const lote = await client.query(
      `INSERT INTO lotes (producto_id, ubicacion_id, cantidad, fecha_caducidad, costo_unitario)
       VALUES ($1,$2,0,$3,$4) RETURNING id`,
      [producto_id, ubicacion_destino || null, fecha_caducidad || null, costo_unitario || null]
    );

    await client.query(
      `INSERT INTO movimientos
         (producto_id, lote_id, usuario_id, tipo_movimiento, cantidad,
          cantidad_cajas, presentacion_id, ubicacion_destino, motivo, costo_unitario)
       VALUES ($1,$2,$3,'ENTRADA',$4,$5,$6,$7,$8,$9)`,
      [producto_id, lote.rows[0].id, req.user.id, cantidadReal,
       cantidadCajas, presentacion_id || null, ubicacion_destino || null,
       motivo || 'Entrada de mercancía', costo_unitario || null]
    );

    await client.query('COMMIT');
    return ok(res, { mensaje: 'Entrada registrada' }, 'Entrada registrada', 201);
  } catch (e) {
    await client.query('ROLLBACK');
    return fail(res, e.message, e.message.includes('Stock') ? 422 : 500);
  } finally {
    client.release();
  }
});

// SALIDA
router.post('/salida', auth, async (req, res) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const { producto_id, cantidad, ubicacion_origen, motivo } = req.body;

    const lotes = await client.query(
      `SELECT * FROM lotes
       WHERE producto_id = $1 AND cantidad > 0 AND activo = TRUE
       ORDER BY fecha_caducidad ASC NULLS LAST, fecha_ingreso ASC`,
      [producto_id]
    );

    let restante = parseFloat(cantidad);
    for (const lote of lotes.rows) {
      if (restante <= 0) break;
      const descontar = Math.min(parseFloat(lote.cantidad), restante);
      await client.query(
        `INSERT INTO movimientos
           (producto_id, lote_id, usuario_id, tipo_movimiento, cantidad, ubicacion_origen, motivo)
         VALUES ($1,$2,$3,'SALIDA',$4,$5,$6)`,
        [producto_id, lote.id, req.user.id, descontar,
         ubicacion_origen || null, motivo || 'Salida de inventario']
      );
      restante -= descontar;
    }

    if (restante > 0) throw new Error(`Stock insuficiente. Faltan ${restante} unidades`);

    await client.query('COMMIT');
    return ok(res, { mensaje: 'Salida registrada' }, 'Salida registrada', 201);
  } catch (e) {
    await client.query('ROLLBACK');
    return fail(res, e.message, e.message.includes('Stock') ? 422 : 500);
  } finally {
    client.release();
  }
});

// MERMA
router.post('/merma', auth, async (req, res) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const { producto_id, cantidad, ubicacion_origen, motivo } = req.body;

    const lotes = await client.query(
      `SELECT * FROM lotes
       WHERE producto_id = $1 AND cantidad > 0 AND activo = TRUE
       ORDER BY fecha_caducidad ASC NULLS LAST`,
      [producto_id]
    );

    let restante = parseFloat(cantidad);
    for (const lote of lotes.rows) {
      if (restante <= 0) break;
      const descontar = Math.min(parseFloat(lote.cantidad), restante);
      await client.query(
        `INSERT INTO movimientos
           (producto_id, lote_id, usuario_id, tipo_movimiento, cantidad, ubicacion_origen, motivo)
         VALUES ($1,$2,$3,'MERMA',$4,$5,$6)`,
        [producto_id, lote.id, req.user.id, descontar,
         ubicacion_origen || null, motivo || 'Merma']
      );
      restante -= descontar;
    }

    if (restante > 0) throw new Error('Stock insuficiente');
    await client.query('COMMIT');
    return ok(res, { mensaje: 'Merma registrada' }, 'Merma registrada', 201);
  } catch (e) {
    await client.query('ROLLBACK');
    return fail(res, e.message, 422);
  } finally {
    client.release();
  }
});

// HISTORIAL
router.get('/', auth, async (req, res) => {
  try {
    const { tipo, desde, hasta, producto_id, page = 1, limit = 30 } = req.query;
    const offset = (page - 1) * limit;
    const params = [req.user.tienda_id];
    let where = 'WHERE d.tienda_id = $1';
    let i = 2;

    if (tipo)       { where += ` AND m.tipo_movimiento = $${i++}`;  params.push(tipo); }
    if (desde)      { where += ` AND m.fecha >= $${i++}`;           params.push(desde); }
    if (hasta)      { where += ` AND m.fecha <= $${i++}`;           params.push(hasta); }
    if (producto_id){ where += ` AND m.producto_id = $${i++}`;      params.push(producto_id); }

    const result = await query(
      `SELECT m.id, m.tipo_movimiento, m.cantidad, m.fecha, m.motivo,
              p.nombre as producto, p.codigo_barras, p.unidad_medida,
              u.nombre as usuario,
              uo.nombre as ubicacion_origen,
              ud.nombre as ubicacion_destino
       FROM movimientos m
       JOIN productos p    ON m.producto_id    = p.id
       JOIN departamentos d ON p.departamento_id = d.id
       JOIN usuarios u     ON m.usuario_id     = u.id
       LEFT JOIN ubicaciones uo ON m.ubicacion_origen  = uo.id
       LEFT JOIN ubicaciones ud ON m.ubicacion_destino = ud.id
       ${where}
       ORDER BY m.fecha DESC
       LIMIT $${i} OFFSET $${i + 1}`,
      [...params, limit, offset]
    );
    return ok(res, result.rows);
  } catch (e) {
    return fail(res, e.message);
  }
});

module.exports = router;
