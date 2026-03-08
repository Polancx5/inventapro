-- Nueva categoría
INSERT INTO categorias_producto (departamento_id, nombre) VALUES
('d1000000-0000-0000-0000-000000000001','Fríos y Embutidos');

-- Productos
INSERT INTO productos
  (departamento_id, categoria_id, nombre, codigo_barras,
   unidad_medida, stock_minimo, stock_actual, tiene_caducidad)
VALUES
  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Fríos y Embutidos' LIMIT 1),
   'QUESO BRIE LYNCOTT 500G','76844799','PIEZA',1,1,TRUE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Fríos y Embutidos' LIMIT 1),
   'QUESO MANCHEGO BARRA 1KG','75006372','PIEZA',1,1,TRUE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Fríos y Embutidos' LIMIT 1),
   'QUESO AMARILLO REBANADO 1.98KG','75006310','PIEZA',1,10,TRUE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Fríos y Embutidos' LIMIT 1),
   'PEPPERONI REBANADO PILGRIMS 11.3KG','78403154','KG',2,16,TRUE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Fríos y Embutidos' LIMIT 1),
   'PECHUGA DE PAVO 3.1KG','74384914','KG',2,12,TRUE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Fríos y Embutidos' LIMIT 1),
   'JAMON VIRGINIA REBANADO','74653874','KG',6,7,TRUE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Fríos y Embutidos' LIMIT 1),
   'QUESO AZUL LYNCOTT 100G','76845000','PIEZA',1,10,TRUE);

