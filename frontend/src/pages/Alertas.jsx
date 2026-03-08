import { useState, useEffect } from 'react';
import { alertasAPI } from '../services/api';

export default function Alertas() {
  const [alertas, setAlertas] = useState([]);
  const [loading, setLoading] = useState(true);

  const cargar = () => {
    setLoading(true);
    alertasAPI.get()
      .then(r => setAlertas(r.data.data))
      .finally(() => setLoading(false));
  };

  useEffect(() => { cargar(); }, []);

  const caducidad = alertas.filter(a => a.tipo_alerta === 'CADUCIDAD');
  const stockBajo = alertas.filter(a => a.tipo_alerta === 'STOCK_BAJO');

  return (
    <div style={{ maxWidth: 600, margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <h1 style={{ color: 'white', fontSize: 24, fontWeight: 800, margin: 0 }}>Alertas</h1>
          <p style={{ color: '#64748B', fontSize: 13, marginTop: 4 }}>
            {alertas.length} alertas activas
          </p>
        </div>
        <button onClick={cargar} style={{
          background: '#1A1D27', border: '1px solid #2D3247', borderRadius: 10,
          padding: '8px 12px', cursor: 'pointer', color: '#94A3B8', fontSize: 16
        }}>🔄</button>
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
      ) : alertas.length === 0 ? (
        <div style={{ textAlign: 'center', padding: 60 }}>
          <div style={{
            width: 72, height: 72, borderRadius: 20, margin: '0 auto 16px',
            background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32
          }}>✅</div>
          <p style={{ color: 'white', fontSize: 18, fontWeight: 700 }}>¡Todo en orden!</p>
          <p style={{ color: '#64748B', fontSize: 13, marginTop: 6 }}>No hay alertas activas</p>
        </div>
      ) : (
        <>
          {caducidad.length > 0 && (
            <div style={{ marginBottom: 24 }}>
              <p style={{ color: '#F59E0B', fontSize: 11, fontWeight: 700,
                          textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10 }}>
                ⏰ Próximos a caducar ({caducidad.length})
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {caducidad.map((a, i) => (
                  <div key={i} style={{
                    display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px',
                    borderRadius: 12,
                    background: a.dias_para_caducar <= 0 ? 'rgba(239,68,68,0.1)' : 'rgba(245,158,11,0.08)',
                    border: `1px solid ${a.dias_para_caducar <= 0 ? 'rgba(239,68,68,0.3)' : 'rgba(245,158,11,0.2)'}`
                  }}>
                    <div style={{
                      width: 44, height: 44, borderRadius: 10, flexShrink: 0,
                      background: a.dias_para_caducar <= 0 ? '#EF444425' : '#F59E0B25',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 12, fontWeight: 900,
                      color: a.dias_para_caducar <= 0 ? '#EF4444' : '#F59E0B'
                    }}>
                      {a.dias_para_caducar <= 0 ? '!' : `${a.dias_para_caducar}d`}
                    </div>
                    <div style={{ flex: 1 }}>
                      <p style={{ color: 'white', fontSize: 13, fontWeight: 600 }}>{a.producto}</p>
                      <p style={{ color: '#94A3B8', fontSize: 11, marginTop: 2 }}>
                        {a.cantidad} uds · {a.ubicacion || 'Sin ubicación'}
                      </p>
                    </div>
                    <p style={{ color: '#64748B', fontSize: 11, flexShrink: 0 }}>
                      {a.fecha_caducidad
                        ? new Date(a.fecha_caducidad).toLocaleDateString('es-MX', { day:'2-digit', month:'short' })
                        : '—'}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {stockBajo.length > 0 && (
            <div>
              <p style={{ color: '#EF4444', fontSize: 11, fontWeight: 700,
                          textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10 }}>
                📉 Stock bajo ({stockBajo.length})
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {stockBajo.map((a, i) => (
                  <div key={i} style={{
                    display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px',
                    borderRadius: 12,
                    background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)'
                  }}>
                    <span style={{ fontSize: 22, flexShrink: 0 }}>📉</span>
                    <div style={{ flex: 1 }}>
                      <p style={{ color: 'white', fontSize: 13, fontWeight: 600 }}>{a.producto}</p>
                      <p style={{ color: '#94A3B8', fontSize: 11, marginTop: 2 }}>{a.departamento}</p>
                    </div>
                    <div style={{ textAlign: 'right', flexShrink: 0 }}>
                      <p style={{ color: '#EF4444', fontSize: 14, fontWeight: 800 }}>{a.cantidad}</p>
                      <p style={{ color: '#64748B', fontSize: 10 }}>stock actual</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
