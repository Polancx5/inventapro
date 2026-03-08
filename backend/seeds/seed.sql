TRUNCATE TABLE usuarios, productos, proveedores, categorias_producto, ubicaciones, departamentos, tiendas RESTART IDENTITY CASCADE;

INSERT INTO tiendas (id, nombre, direccion) VALUES
('11111111-1111-1111-1111-111111111111','Fresko Querétaro Antea','Blvd. Bernardo Quintana, Querétaro');

INSERT INTO departamentos (id, tienda_id, nombre, descripcion, color_hex) VALUES
('d1000000-0000-0000-0000-000000000001','11111111-1111-1111-1111-111111111111','Xpressa Café','Cafetería especializada','#6366F1');

INSERT INTO ubicaciones (departamento_id, nombre, tipo) VALUES
('d1000000-0000-0000-0000-000000000001','Mostrador Piso','PISO'),
('d1000000-0000-0000-0000-000000000001','Cámara 1 - Lácteos','CAMARA'),
('d1000000-0000-0000-0000-000000000001','Cámara 2 - Jugos','CAMARA'),
('d1000000-0000-0000-0000-000000000001','Bodega Seco','BODEGA');

INSERT INTO categorias_producto (departamento_id, nombre) VALUES
('d1000000-0000-0000-0000-000000000001','Lácteos'),
('d1000000-0000-0000-0000-000000000001','Cafés y Granos'),
('d1000000-0000-0000-0000-000000000001','Jarabes'),
('d1000000-0000-0000-0000-000000000001','Desechables'),
('d1000000-0000-0000-0000-000000000001','Panificación');

INSERT INTO proveedores (tienda_id, nombre, telefono) VALUES
('11111111-1111-1111-1111-111111111111','Lala Distribuciones','442-100-0001'),
('11111111-1111-1111-1111-111111111111','Bimbo Mayoreo','442-100-0002'),
('11111111-1111-1111-1111-111111111111','Nestlé México','442-100-0003');

INSERT INTO productos (departamento_id, nombre, codigo_barras, unidad_medida, stock_minimo) VALUES
('d1000000-0000-0000-0000-000000000001','Leche Entera Lala 1L','7501055900785','PIEZA',24),
('d1000000-0000-0000-0000-000000000001','Crema Lala 200ml','7501055901089','PIEZA',12),
('d1000000-0000-0000-0000-000000000001','Café Nescafé Clásico 500g','7501058600122','PIEZA',4),
('d1000000-0000-0000-0000-000000000001','Jarabe Vainilla Monin 1L','3052910010150','PIEZA',2),
('d1000000-0000-0000-0000-000000000001','Jarabe Caramelo Monin 1L','3052910010167','PIEZA',2),
('d1000000-0000-0000-0000-000000000001','Vaso Térmico 12oz','7501000000001','PIEZA',200),
('d1000000-0000-0000-0000-000000000001','Muffin Blueberry','7441029682145','PIEZA',12);

INSERT INTO usuarios (tienda_id, nombre, email, password_hash, rol) VALUES
('11111111-1111-1111-1111-111111111111','Emiliano Polanco','emiliano@xpressacafe.mx',
'$2b$10$VCQnk5OBYnxVhTszPDDQYuoDgvw83Tb2y1vEao27v1VAJMEflWYyO','ADMIN');
