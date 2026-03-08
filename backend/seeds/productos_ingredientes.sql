-- Nuevas categorías
INSERT INTO categorias_producto (departamento_id, nombre) VALUES
('d1000000-0000-0000-0000-000000000001','Ingredientes y Toppings'),
('d1000000-0000-0000-0000-000000000001','Concentrados'),
('d1000000-0000-0000-0000-000000000001','Lácteos');

-- Productos
INSERT INTO productos
  (departamento_id, categoria_id, nombre, codigo_barras,
   unidad_medida, stock_minimo, stock_actual, tiene_caducidad)
VALUES
  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Ingredientes y Toppings' LIMIT 1),
   'MALVAVISCOS 400GR','77660435','PIEZA',5,4,FALSE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Chocolate' LIMIT 1),
   'GRANILLO SEMI AMARGO SICAO 1KG','78415263','KG',2,2,FALSE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Chocolate' LIMIT 1),
   'COCOA NATURAL 10/12 1KG','78415256','KG',4,7,FALSE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Ingredientes y Toppings' LIMIT 1),
   'GARNITURA LIMON AMARILLO 100G','79060547','PIEZA',1,1,TRUE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Concentrados' LIMIT 1),
   'CONCENTRADO DE CAPPUCCINO 6 BOT','77737342','PIEZA',6,6,FALSE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Concentrados' LIMIT 1),
   'COLD BREW BAG IN BOX 3L','78867444','LITRO',3,6,TRUE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Concentrados' LIMIT 1),
   'OREGON CHAI ESPECIADO','78867567','KG',7,14,FALSE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Ingredientes y Toppings' LIMIT 1),
   'MATCHA 1KG','78698376','KG',4,9,FALSE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Concentrados' LIMIT 1),
   'CONCENTRADO DE CAPPUCCINO 4L','79301039','LITRO',4,7,FALSE),

  ('d1000000-0000-0000-0000-000000000001',
   (SELECT id FROM categorias_producto WHERE nombre='Lácteos' LIMIT 1),
   'CREMA PARA BATIR LYNCOTT 980ML','76716935','PIEZA',1,1,TRUE);
