-- Categoría bebidas vegetales
INSERT INTO categorias_producto (departamento_id, nombre) VALUES
('d1000000-0000-0000-0000-000000000001','Bebidas Vegetales');

-- Productos
INSERT INTO productos
  (departamento_id, categoria_id, nombre, codigo_barras,
   unidad_medida, stock_minimo, stock_actual, tiene_caducidad)
VALUES
  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Lácteos' LIMIT 1),
   'LECHE LIGHT LALA 1L','78505087','LITRO',12,44,TRUE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Lácteos' LIMIT 1),
   'LECHE DESLACTOSADA LALA 1L','78505094','LITRO',12,94,TRUE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Lácteos' LIMIT 1),
   'LECHE DESLACTOSADA LIGHT LALA 1L','78505155','LITRO',12,70,TRUE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Lácteos' LIMIT 1),
   'LECHE PREMIUM VOLCANES 1L','78510647','LITRO',12,0,TRUE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Bebidas Vegetales' LIMIT 1),
   'ALIMENTO LIQUIDO DE SOYA 1L','78821552','LITRO',12,23,TRUE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Bebidas Vegetales' LIMIT 1),
   'ALIMENTO LIQUIDO DE AVENA 1L','78821651','LITRO',12,0,TRUE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Bebidas Vegetales' LIMIT 1),
   'ALIMENTO LIQUIDO DE COCO 1L','78821682','LITRO',12,18,TRUE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Bebidas Vegetales' LIMIT 1),
   'ALIMENTO LIQUIDO DE ALMENDRA 1L','78821545','LITRO',12,16,TRUE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Bebidas Vegetales' LIMIT 1),
   'ALIMENTO LIQUIDO DE AVENA OATLY 1L','78292123','LITRO',6,6,TRUE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Lácteos' LIMIT 1),
   'LECHE ENTERA LYNCOTT PREMIUM PLUS 1L','76841729','LITRO',12,68,TRUE);

