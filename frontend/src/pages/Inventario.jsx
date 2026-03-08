import { useState, useEffect } from 'react';
import { productosAPI } from '../services/api';

export default function Inventario() {
  const [productos, setProductos] = useState([]);
  const [busqueda, setBusqueda]   = useState('');
  const [loading, setLoading]     = useState(true);

  const cargar = async (search = '') => {
    setLoading(true);
    try {
      const res = await productosAPI.getAll(search);
      setProductos(res.data.data);
    } finally { setLoading(false); }
  };

  useEffect(() => { cargar(); }, []);

  useEffect(() => {
    const t = setTimeout(() => cargar(busqueda), 400);
    return () => clearTimeout(t);
  }, [busqueda]);

  return (
    <div style={{ maxWidth: 900, margin: '0 auto' }}>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ color: 'white', fontSize: 24, fontWeight: 800, margin: 0 }}>Inventario</h1>
        <p style={{ color: '#64748B', fontSize: 13, marginTop: 4 }}>
          {productos.length} productos registrados
        </p>
      </div>

      {/* Búsqueda */}
      <div style={{ position: 'relative', marginBottom: 16 }}>
        <span style={{ position: 'absolute', left: 14, top: '50%',
                       transform: 'translateY(-50%)', fontSize: 16 }}>🔍</span>
        <input
          type="text" value={busqueda}
          onChange={e => setBusqueda(e.target.value)}
          placeholder="Buscar por nombre o código de barras..."
          style={{
            width: '100%', padding: '12px 14px 12px 42px',
            borderRadius: 12, background: '#1A1D27',
            border: '1px solid #2D3247', color: 'white',
            fontSize: 14, outline: 'none', boxSizing: 'border-box'
          }}
        />
      </div>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: 60 }}>
          <div style={{
            width: 32, height: 32, borderRadius: '50%',
            border: '3px solid #6366F1', borderTopColor: 'transparent',
            animation: 'spin 0.8s linear infinite'
          }} />
          <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
        </div>
      ) : (
        <div style={{ background: '#1A1D27', border: '1px solid #2D3247', borderRadius: 16, overflow: 'hidden' }}>
          {productos.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 48, color: '#475569' }}>
              <p style={{ fontSize: 40, marginBottom: 8 }}>📦</p>
              <p>No se encontraron productos</p>
            </div>
          ) : (
            productos.map((p, i) => (
              <div key={p.id} style={{
                display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px',
                borderBottom: i < productos.length - 1 ? '1px solid #1E2235' : 'none',
                background: i % 2 ? 'rgba(255,255,255,0.02)' : 'transparent'
              }}>
                {/* Ícono */}
                <div style={{
                  width: 40, height: 40, borderRadius: 10, flexShrink: 0,
                  background: 'rgba(99,102,241,0.15)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18
                }}>📦</div>

                {/* Info */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ color: 'white', fontSize: 14, fontWeight: 600,
                               overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {p.nombre}
                  </p>
                  <p style={{ color: '#64748B', fontSize: 11, marginTop: 2 }}>
                    {p.codigo_barras} · {p.categoria_nombre || 'Sin categoría'}
                  </p>
                </div>

                {/* Stock */}
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <p style={{
                    fontSize: 16, fontWeight: 800,
                    color: p.stock_actual <= p.stock_minimo ? '#EF4444' : '#10B981'
                  }}>
                    {p.stock_actual}
                  </p>
                  <p style={{ color: '#64748B', fontSize: 11 }}>{p.unidad_medida}</p>
                </div>

                {/* Badge */}
                <div style={{ flexShrink: 0 }}>
                  {p.stock_actual <= p.stock_minimo ? (
                    <span style={{
                      background: '#EF444420', color: '#EF4444',
                      padding: '3px 8px', borderRadius: 20, fontSize: 11, fontWeight: 600
                    }}>Bajo</span>
                  ) : (
                    <span style={{
                      background: '#10B98120', color: '#10B981',
                      padding: '3px 8px', borderRadius: 20, fontSize: 11, fontWeight: 600
                    }}>OK</span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
