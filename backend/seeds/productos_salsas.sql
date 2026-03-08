-- Nueva categoría
INSERT INTO categorias_producto (departamento_id, nombre) VALUES
('d1000000-0000-0000-0000-000000000001','Salsas y Condimentos');

-- Productos
INSERT INTO productos
  (departamento_id, categoria_id, nombre, codigo_barras,
   unidad_medida, stock_minimo, stock_actual, tiene_caducidad)
VALUES
  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Salsas y Condimentos' LIMIT 1),
   'MAYONESA GALON','77580511','PIEZA',4,7,TRUE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Salsas y Condimentos' LIMIT 1),
   'LA COSTENA NACHOS LATA 2800G','76425707','PIEZA',6,4,TRUE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Salsas y Condimentos' LIMIT 1),
   'MOSTAZA SQUEEZABLE 255G','78220164','PIEZA',12,8,TRUE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Salsas y Condimentos' LIMIT 1),
   'DVG PUMPKIN PIE SAUCE','78289307','LITRO',1,1,TRUE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Salsas y Condimentos' LIMIT 1),
   'BT PUMPKIN SPICE','78289260','KG',4,3,TRUE);

