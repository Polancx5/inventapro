-- Nueva categoría endulzantes
INSERT INTO categorias_producto (departamento_id, nombre) VALUES
('d1000000-0000-0000-0000-000000000001','Chocolate'),
('d1000000-0000-0000-0000-000000000001','Endulzantes');

-- Productos
INSERT INTO productos
  (departamento_id, categoria_id, nombre, codigo_barras,
   unidad_medida, stock_minimo, stock_actual, tiene_caducidad)
VALUES
  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Chocolate' LIMIT 1),
   'CHOCOLATE DIEMME 1KG','77095220','KG',6,0,FALSE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Endulzantes' LIMIT 1),
   'AZUCAR REFINADA SOBRE','7510096200459','SOBRE',500,4900,FALSE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Endulzantes' LIMIT 1),
   'AZUCAR MASCABADO SOBRE','7501096200433','SOBRE',500,5400,FALSE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Endulzantes' LIMIT 1),
   'SPLENDA ORIGINAL SOBRE','77686213','SOBRE',500,4409,FALSE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Endulzantes' LIMIT 1),
   'STEVIA SUPER LIFE SOBRE','7503011325146','SOBRE',500,4384,FALSE);
