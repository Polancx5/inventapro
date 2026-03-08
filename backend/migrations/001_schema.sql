CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

CREATE TABLE tiendas (
    id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nombre     VARCHAR(100) NOT NULL,
    direccion  TEXT,
    activo     BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE departamentos (
    id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tienda_id   UUID NOT NULL REFERENCES tiendas(id) ON DELETE CASCADE,
    nombre      VARCHAR(100) NOT NULL,
    descripcion TEXT,
    color_hex   VARCHAR(7) DEFAULT '#6366F1',
    activo      BOOLEAN DEFAULT TRUE,
    created_at  TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE ubicaciones (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    departamento_id UUID NOT NULL REFERENCES departamentos(id) ON DELETE CASCADE,
    nombre          VARCHAR(100) NOT NULL,
    tipo            VARCHAR(50),
    activo          BOOLEAN DEFAULT TRUE,
    created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE categorias_producto (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    departamento_id UUID REFERENCES departamentos(id),
    nombre          VARCHAR(100) NOT NULL
);

CREATE TABLE proveedores (
    id        UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tienda_id UUID NOT NULL REFERENCES tiendas(id),
    nombre    VARCHAR(150) NOT NULL,
    contacto  VARCHAR(100),
    telefono  VARCHAR(20),
    activo    BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE productos (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    departamento_id UUID NOT NULL REFERENCES departamentos(id),
    categoria_id    UUID REFERENCES categorias_producto(id),
    proveedor_id    UUID REFERENCES proveedores(id),
    nombre          VARCHAR(200) NOT NULL,
    descripcion     TEXT,
    codigo_barras   VARCHAR(50) UNIQUE,
    unidad_medida   VARCHAR(30) NOT NULL DEFAULT 'PIEZA',
    stock_minimo    DECIMAL(10,3) DEFAULT 0,
    stock_actual    DECIMAL(10,3) DEFAULT 0,
    requiere_lote   BOOLEAN DEFAULT TRUE,
    tiene_caducidad BOOLEAN DEFAULT TRUE,
    activo          BOOLEAN DEFAULT TRUE,
    created_at      TIMESTAMPTZ DEFAULT NOW(),
    updated_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_productos_barras ON productos(codigo_barras);
CREATE INDEX idx_productos_depto  ON productos(departamento_id);

CREATE TABLE presentaciones (
    id                    UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    producto_id           UUID NOT NULL REFERENCES productos(id) ON DELETE CASCADE,
    nombre_presentacion   VARCHAR(100) NOT NULL,
    codigo_barras         VARCHAR(50),
    unidades_equivalentes DECIMAL(10,3) NOT NULL DEFAULT 1,
    activo                BOOLEAN DEFAULT TRUE,
    created_at            TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE lotes (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    producto_id     UUID NOT NULL REFERENCES productos(id),
    ubicacion_id    UUID REFERENCES ubicaciones(id),
    numero_lote     VARCHAR(100),
    cantidad        DECIMAL(10,3) NOT NULL DEFAULT 0,
    fecha_ingreso   DATE NOT NULL DEFAULT CURRENT_DATE,
    fecha_caducidad DATE,
    costo_unitario  DECIMAL(10,4),
    activo          BOOLEAN DEFAULT TRUE,
    created_at      TIMESTAMPTZ DEFAULT NOW(),
    updated_at      TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT lote_cantidad_positiva CHECK (cantidad >= 0)
);

CREATE INDEX idx_lotes_producto  ON lotes(producto_id);
CREATE INDEX idx_lotes_caducidad ON lotes(fecha_caducidad);

CREATE TYPE tipo_movimiento_enum AS ENUM (
    'ENTRADA','SALIDA','MERMA','TRASLADO','AJUSTE'
);

CREATE TYPE rol_usuario_enum AS ENUM ('ADMIN','SUPERVISOR','EMPLEADO');

CREATE TABLE usuarios (
    id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tienda_id     UUID NOT NULL REFERENCES tiendas(id),
    nombre        VARCHAR(100) NOT NULL,
    email         VARCHAR(150) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    rol           rol_usuario_enum DEFAULT 'EMPLEADO',
    activo        BOOLEAN DEFAULT TRUE,
    ultimo_acceso TIMESTAMPTZ,
    created_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE movimientos (
    id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    producto_id       UUID NOT NULL REFERENCES productos(id),
    lote_id           UUID REFERENCES lotes(id),
    usuario_id        UUID NOT NULL REFERENCES usuarios(id),
    tipo_movimiento   tipo_movimiento_enum NOT NULL,
    cantidad          DECIMAL(10,3) NOT NULL,
    cantidad_cajas    DECIMAL(10,3),
    presentacion_id   UUID REFERENCES presentaciones(id),
    ubicacion_origen  UUID REFERENCES ubicaciones(id),
    ubicacion_destino UUID REFERENCES ubicaciones(id),
    motivo            TEXT,
    costo_unitario    DECIMAL(10,4),
    fecha             TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT movimiento_cantidad_positiva CHECK (cantidad > 0)
);

CREATE INDEX idx_movimientos_producto ON movimientos(producto_id);
CREATE INDEX idx_movimientos_fecha    ON movimientos(fecha DESC);
CREATE INDEX idx_movimientos_tipo     ON movimientos(tipo_movimiento);

-- Trigger: actualiza stock automáticamente al insertar movimiento
CREATE OR REPLACE FUNCTION actualizar_stock()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.tipo_movimiento IN ('ENTRADA', 'AJUSTE') THEN
        UPDATE productos SET stock_actual = stock_actual + NEW.cantidad, updated_at = NOW()
        WHERE id = NEW.producto_id;
        IF NEW.lote_id IS NOT NULL THEN
            UPDATE lotes SET cantidad = cantidad + NEW.cantidad, updated_at = NOW()
            WHERE id = NEW.lote_id;
        END IF;
    ELSIF NEW.tipo_movimiento IN ('SALIDA', 'MERMA') THEN
        IF (SELECT stock_actual FROM productos WHERE id = NEW.producto_id) < NEW.cantidad THEN
            RAISE EXCEPTION 'Stock insuficiente para el producto %', NEW.producto_id;
        END IF;
        UPDATE productos SET stock_actual = stock_actual - NEW.cantidad, updated_at = NOW()
        WHERE id = NEW.producto_id;
        IF NEW.lote_id IS NOT NULL THEN
            UPDATE lotes SET cantidad = cantidad - NEW.cantidad, updated_at = NOW()
            WHERE id = NEW.lote_id;
        END IF;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_actualizar_stock
    AFTER INSERT ON movimientos
    FOR EACH ROW EXECUTE FUNCTION actualizar_stock();

-- Vista: alertas activas
CREATE OR REPLACE VIEW vista_alertas AS
SELECT 'CADUCIDAD' AS tipo_alerta,
       p.nombre AS producto, l.fecha_caducidad, l.cantidad,
       u.nombre AS ubicacion, d.nombre AS departamento, d.id AS departamento_id,
       (l.fecha_caducidad - CURRENT_DATE) AS dias_para_caducar
FROM lotes l
JOIN productos p   ON l.producto_id  = p.id
JOIN ubicaciones u ON l.ubicacion_id = u.id
JOIN departamentos d ON p.departamento_id = d.id
WHERE l.activo = TRUE AND l.cantidad > 0
  AND l.fecha_caducidad IS NOT NULL
  AND l.fecha_caducidad <= CURRENT_DATE + INTERVAL '3 days'

UNION ALL

SELECT 'STOCK_BAJO', p.nombre, NULL, p.stock_actual,
       NULL, d.nombre, d.id, NULL
FROM productos p
JOIN departamentos d ON p.departamento_id = d.id
WHERE p.activo = TRUE AND p.stock_actual <= p.stock_minimo;
