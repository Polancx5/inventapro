UPDATE categorias_producto SET nombre = 'Cafes' WHERE nombre = 'Cafés y Granos';
UPDATE categorias_producto SET nombre = 'Leches' WHERE nombre = 'Lácteos';
UPDATE categorias_producto SET nombre = 'Leches' WHERE nombre = 'Bebidas Vegetales';
UPDATE categorias_producto SET nombre = 'Postres' WHERE nombre = 'Panificación';
UPDATE categorias_producto SET nombre = 'Postres' WHERE nombre = 'Chocolate';
UPDATE categorias_producto SET nombre = 'Frios' WHERE nombre = 'Fríos y Embutidos';
UPDATE categorias_producto SET nombre = 'Tes' WHERE nombre = 'Tés';
DELETE FROM categorias_producto WHERE nombre IN ('Cafés','Tés','Lácteos');
