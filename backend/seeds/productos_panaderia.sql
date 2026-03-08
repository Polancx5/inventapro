INSERT INTO productos
  (departamento_id, categoria_id, nombre, codigo_barras,
   unidad_medida, stock_minimo, stock_actual, tiene_caducidad)
VALUES
  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Panificación' LIMIT 1),
   'ROLLO DE CANELA','76686481','PIEZA',12,15,TRUE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Panificación' LIMIT 1),
   'PAN DE CAJA INTEGRAL','78821149','PIEZA',4,2,TRUE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Panificación' LIMIT 1),
   'CROISSANT','78821132','PIEZA',18,27,TRUE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Panificación' LIMIT 1),
   'BROWNIE','76686535','PIEZA',24,41,TRUE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Panificación' LIMIT 1),
   'MUFFIN BLUEBERRY','76686498','PIEZA',24,21,TRUE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Panificación' LIMIT 1),
   'MUFFIN CHOCOLATE','76686504','PIEZA',24,28,TRUE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Panificación' LIMIT 1),
   'PANQUE LIMON','76686511','PIEZA',24,34,TRUE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Panificación' LIMIT 1),
   'PANQUE DE VAINILLA REBANADA','78821156','PIEZA',18,15,TRUE);
