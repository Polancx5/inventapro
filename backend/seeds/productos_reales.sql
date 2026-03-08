-- Limpiar productos de muestra
DELETE FROM productos
WHERE departamento_id = 'd1000000-0000-0000-0000-000000000001'
AND nombre IN (
  'Leche Entera Lala 1L','Crema Lala 200ml','Café Nescafé Clásico 500g',
  'Jarabe Vainilla Monin 1L','Jarabe Caramelo Monin 1L',
  'Vaso Térmico 12oz','Muffin Blueberry'
);

-- Insertar tus cafés reales
INSERT INTO productos
  (departamento_id, categoria_id, nombre, codigo_barras,
   unidad_medida, stock_minimo, stock_actual, tiene_caducidad)
VALUES
  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Cafés y Granos' LIMIT 1),
   'MEZCLA CITY NO 3','77480934','KG',5,22,FALSE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Cafés y Granos' LIMIT 1),
   'EXPRESSO ULTRA CREMA','77480927','KG',5,4,FALSE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Cafés y Granos' LIMIT 1),
   'MEZCLA CITY NO 3 DECAF','77480941','KG',5,5,FALSE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Cafés y Granos' LIMIT 1),
   'CAFE KUNALKI 1KG','74928897','KG',3,8,FALSE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Cafés y Granos' LIMIT 1),
   'CAFÉ MAURO DE LUXE','77821218','KG',6,0,FALSE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Cafés y Granos' LIMIT 1),
   'CAFÉ BACIO AZUL 1KG','77958495','KG',6,3,FALSE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Cafés y Granos' LIMIT 1),
   'CAFÉ BACIO NEGRO 1KG','77958594','KG',6,4,FALSE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Cafés y Granos' LIMIT 1),
   'CAFE BORBONE ROSSO 1KG','74624089','KG',6,22,FALSE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Cafés y Granos' LIMIT 1),
   'HAUSBRANDT VENEZIA 1KG','77660411','KG',6,11,FALSE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Cafés y Granos' LIMIT 1),
   'CAGLIARI GRAN ROSSA 1KG','77725066','KG',6,13,FALSE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Cafés y Granos' LIMIT 1),
   'CAFE ATTIBASSI MISCELA 1918 1KG','74574704','KG',6,37,FALSE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Cafés y Granos' LIMIT 1),
   'CAFÉ PUEBLA 500G','78833005','PIEZA',6,9,FALSE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Cafés y Granos' LIMIT 1),
   'CAFÉ DIEMME DESCAFEINADO 1KG','77095237','KG',3,4,FALSE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Cafés y Granos' LIMIT 1),
   'CAFÉ DIEMME ORO 1KG','77095244','KG',3,4,FALSE);
