import { useState, useEffect } from 'react';
import { movimientosAPI } from '../services/api';

const TIPOS    = ['', 'ENTRADA', 'SALIDA', 'MERMA', 'TRASLADO', 'AJUSTE'];
const COLORES  = {
  ENTRADA:  { bg: '#10B98120', color: '#10B981' },
  SALIDA:   { bg: '#3B82F620', color: '#3B82F6' },
  MERMA:    { bg: '#EF444420', color: '#EF4444' },
  TRASLADO: { bg: '#F59E0B20', color: '#F59E0B' },
  AJUSTE:   { bg: '#8B5CF620', color: '#8B5CF6' },
};

export default function Movimientos() {
  const [movimientos, setMovimientos] = useState([]);
  const [loading, setLoading]         = useState(true);
  const [filtro, setFiltro] = useState({ tipo: '', desde: '', hasta: '' });

  useEffect(() => {
    setLoading(true);
    const params = {};
    if (filtro.tipo)  params.tipo  = filtro.tipo;
    if (filtro.desde) params.desde = filtro.desde;
    if (filtro.hasta) params.hasta = filtro.hasta;
    movimientosAPI.historial(params)
      .then(r => setMovimientos(r.data.data))
      .finally(() => setLoading(false));
  }, [filtro]);

  const selectStyle = {
    padding: '9px 12px', borderRadius: 10, fontSize: 13,
    background: '#1A1D27', border: '1px solid #2D3247',
    color: 'white', outline: 'none'
  };

  return (
    <div style={{ maxWidth: 700, margin: '0 auto' }}>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ color: 'white', fontSize: 24, fontWeight: 800, margin: 0 }}>Movimientos</h1>
        <p style={{ color: '#64748B', fontSize: 13, marginTop: 4 }}>Historial completo de inventario</p>
      </div>

      {/* Filtros */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
        <select value={filtro.tipo} onChange={e => setFiltro(f => ({...f, tipo: e.target.value}))}
                style={selectStyle}>
          {TIPOS.map(t => <option key={t} value={t}>{t || 'Todos los tipos'}</option>)}
        </select>
        <input type="date" value={filtro.desde}
               onChange={e => setFiltro(f => ({...f, desde: e.target.value}))}
               style={selectStyle} />
        <input type="date" value={filtro.hasta}
               onChange={e => setFiltro(f => ({...f, hasta: e.target.value}))}
               style={selectStyle} />
        {(filtro.tipo || filtro.desde || filtro.hasta) && (
          <button onClick={() => setFiltro({ tipo: '', desde: '', hasta: '' })} style={{
            ...selectStyle, cursor: 'pointer', color: '#EF4444', border: '1px solid rgba(239,68,68,0.3)'
          }}>✕ Limpiar</button>
        )}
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
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {movimientos.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 48, color: '#475569' }}>
              <p style={{ fontSize: 40, marginBottom: 8 }}>📋</p>
              <p>Sin movimientos en este período</p>
            </div>
          ) : movimientos.map(m => {
            const c = COLORES[m.tipo_movimiento] || { bg: '#33333340', color: '#aaa' };
            return (
              <div key={m.id} style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px',
                background: '#1A1D27', border: '1px solid #2D3247', borderRadius: 12
              }}>
                <span style={{
                  padding: '4px 10px', borderRadius: 8, fontSize: 11, fontWeight: 700,
                  background: c.bg, color: c.color, flexShrink: 0, whiteSpace: 'nowrap'
                }}>
                  {m.tipo_movimiento}
                </span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ color: 'white', fontSize: 13, fontWeight: 600,
                               overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {m.producto}
                  </p>
                  <p style={{ color: '#64748B', fontSize: 11, marginTop: 2 }}>
                    {m.motivo || '—'} · {m.usuario}
                  </p>
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <p style={{ fontSize: 14, fontWeight: 800, color: c.color }}>
                    {['SALIDA','MERMA'].includes(m.tipo_movimiento) ? '-' : '+'}{m.cantidad}
                  </p>
                  <p style={{ color: '#64748B', fontSize: 10, marginTop: 2 }}>
                    {new Date(m.fecha).toLocaleDateString('es-MX', { day:'2-digit', month:'short', hour:'2-digit', minute:'2-digit' })}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
