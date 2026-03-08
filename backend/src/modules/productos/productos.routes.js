const router = require('express').Router();
const { query } = require('../../config/database');
const auth = require('../../shared/middlewares/auth');
const { ok, fail } = require('../../shared/utils/response');

router.get('/', auth, async (req, res) => {
  try {
    const { search, categoria_id } = req.query;
    let sql = `
      SELECT p.*, d.nombre as departamento_nombre,
             cat.nombre as categoria_nombre,
             prov.nombre as proveedor_nombre
      FROM productos p
      LEFT JOIN departamentos d   ON p.departamento_id = d.id
      LEFT JOIN categorias_producto cat ON p.categoria_id = cat.id
      LEFT JOIN proveedores prov  ON p.proveedor_id = prov.id
      WHERE d.tienda_id = $1 AND p.activo = TRUE
    `;
    const params = [req.user.tienda_id];
    let i = 2;

    if (categoria_id) {
      sql += ` AND p.categoria_id = $${i++}`;
      params.push(categoria_id);
    }
    if (search) {
      sql += ` AND (p.nombre ILIKE $${i} OR p.codigo_barras = $${i + 1})`;
      params.push(`%${search}%`, search);
      i += 2;
    }

    sql += ` ORDER BY p.nombre`;
    const result = await query(sql, params);
    return ok(res, result.rows);
  } catch (e) {
    return fail(res, e.message);
  }
});

router.get('/barcode/:codigo', auth, async (req, res) => {
  try {
    const result = await query(
      `SELECT p.*,
              d.nombre as departamento_nombre,
              json_agg(
                json_build_object(
                  'id', pr.id,
                  'nombre', pr.nombre_presentacion,
                  'unidades', pr.unidades_equivalentes,
                  'codigo', pr.codigo_barras
                )
              ) FILTER (WHERE pr.id IS NOT NULL) as presentaciones
       FROM productos p
       LEFT JOIN departamentos d ON p.departamento_id = d.id
       LEFT JOIN presentaciones pr ON pr.producto_id = p.id AND pr.activo = TRUE
       WHERE (p.codigo_barras = $1 OR pr.codigo_barras = $1)
         AND d.tienda_id = $2 AND p.activo = TRUE
       GROUP BY p.id, d.nombre`,
      [req.params.codigo, req.user.tienda_id]
    );
    if (!result.rows.length) return fail(res, 'Producto no encontrado', 404);
    return ok(res, result.rows[0]);
  } catch (e) {
    return fail(res, e.message);
  }
});

router.post('/', auth, async (req, res) => {
  try {
    const { departamento_id, categoria_id, proveedor_id, nombre,
            codigo_barras, unidad_medida, stock_minimo,
            requiere_lote, tiene_caducidad } = req.body;
    const result = await query(
      `INSERT INTO productos
         (departamento_id, categoria_id, proveedor_id, nombre, codigo_barras,
          unidad_medida, stock_minimo, requiere_lote, tiene_caducidad)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`,
      [departamento_id, categoria_id, proveedor_id, nombre, codigo_barras,
       unidad_medida, stock_minimo || 0, requiere_lote ?? true, tiene_caducidad ?? true]
    );
    return ok(res, result.rows[0], 'Producto creado', 201);
  } catch (e) {
    return fail(res, e.message);
  }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const { nombre, stock_minimo, proveedor_id } = req.body;
    const result = await query(
      `UPDATE productos
       SET nombre       = COALESCE($1, nombre),
           stock_minimo = COALESCE($2, stock_minimo),
           proveedor_id = COALESCE($3, proveedor_id),
           updated_at   = NOW()
       WHERE id = $4 RETURNING *`,
      [nombre, stock_minimo, proveedor_id, req.params.id]
    );
    return ok(res, result.rows[0]);
  } catch (e) {
    return fail(res, e.message);
  }
});

module.exports = router;
