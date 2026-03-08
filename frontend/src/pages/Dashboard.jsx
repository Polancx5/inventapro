import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { dashboardAPI } from '../services/api';
import KpiCard from '../components/KpiCard';
import { useAuth } from '../context/AuthContext';
import { Package, AlertTriangle, Trash2, PackagePlus,
         TrendingDown, PackageMinus, QrCode, BarChart3 } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Dashboard() {
  const [data, setData]     = useState(null);
  const [loading, setLoading] = useState(true);
  const { usuario } = useAuth();
  const navigate    = useNavigate();

  useEffect(() => {
    dashboardAPI.get()
      .then(r => setData(r.data.data))
      .catch(() => toast.error('Error cargando dashboard'))
      .finally(() => setLoading(false));
  }, []);

  const acciones = [
    { label: 'Entrada',  emoji: '📥', color: '#10B981', path: '/entrada' },
    { label: 'Salida',   emoji: '📤', color: '#3B82F6', path: '/salida' },
    { label: 'Merma',    emoji: '🗑️', color: '#EF4444', path: '/merma' },
    { label: 'Escanear', emoji: '📷', color: '#6366F1', path: '/entrada' },
    { label: 'Historial',emoji: '📋', color: '#8B5CF6', path: '/movimientos' },
    { label: 'Alertas',  emoji: '🔔', color: '#F59E0B', path: '/alertas' },
  ];

  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 300 }}>
      <div style={{
        width: 36, height: 36, borderRadius: '50%',
        border: '3px solid #6366F1', borderTopColor: 'transparent',
        animation: 'spin 0.8s linear infinite'
      }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
    </div>
  );

  return (
    <div style={{ maxWidth: 800, margin: '0 auto' }}>

      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ color: 'white', fontSize: 24, fontWeight: 800, margin: 0 }}>
          Hola, {usuario?.nombre?.split(' ')[0]} ☕
        </h1>
        <p style={{ color: '#64748B', fontSize: 13, marginTop: 4 }}>
          {new Date().toLocaleDateString('es-MX', { weekday:'long', day:'numeric', month:'long', year:'numeric' })}
        </p>
      </div>

      {/* KPIs */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
        gap: 12, marginBottom: 20
      }}>
        <KpiCard titulo="Productos"    valor={data?.productos_total ?? 0}
                 subtitulo="en inventario"     icon={Package}       color="#6366F1" />
        <KpiCard titulo="Por Caducar"  valor={data?.por_caducar ?? 0}
                 subtitulo="en 3 días"         icon={AlertTriangle} color="#F59E0B" />
        <KpiCard titulo="Mermas Hoy"   valor={data?.mermas_hoy?.unidades ?? 0}
                 subtitulo="unidades"          icon={Trash2}        color="#EF4444" />
        <KpiCard titulo="Entradas Hoy" valor={data?.entradas_hoy?.unidades ?? 0}
                 subtitulo="recibidas"         icon={PackagePlus}   color="#10B981" />
      </div>

      {/* Banner stock bajo */}
      {data?.stock_bajo > 0 && (
        <button onClick={() => navigate('/inventario')} style={{
          width: '100%', display: 'flex', alignItems: 'center', gap: 10,
          padding: '12px 16px', borderRadius: 12, marginBottom: 20,
          background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.25)',
          cursor: 'pointer', textAlign: 'left'
        }}>
          <span style={{ fontSize: 18 }}>📉</span>
          <span style={{ color: '#FCA5A5', fontSize: 13, flex: 1 }}>
            <strong style={{ color: '#EF4444' }}>{data.stock_bajo} productos</strong> con stock bajo el mínimo
          </span>
          <span style={{ color: '#EF4444', fontSize: 12 }}>Ver →</span>
        </button>
      )}

      {/* Acciones rápidas */}
      <p style={{ color: '#64748B', fontSize: 11, fontWeight: 700,
                  textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10 }}>
        Acciones rápidas
      </p>
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
        gap: 10, marginBottom: 28
      }}>
        {acciones.map(({ label, emoji, color, path }) => (
          <button key={label} onClick={() => navigate(path)} style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            gap: 8, padding: '16px 8px', borderRadius: 14,
            background: '#1A1D27', border: '1px solid #2D3247',
            cursor: 'pointer', transition: 'all 0.15s'
          }}
            onMouseEnter={e => e.currentTarget.style.borderColor = color}
            onMouseLeave={e => e.currentTarget.style.borderColor = '#2D3247'}>
            <div style={{
              width: 44, height: 44, borderRadius: 12,
              background: `${color}20`,
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20
            }}>{emoji}</div>
            <span style={{ color: '#94A3B8', fontSize: 12, fontWeight: 500 }}>{label}</span>
          </button>
        ))}
      </div>

      {/* Próximos a caducar */}
      {data?.proximos_caducar?.length > 0 && (
        <div>
          <p style={{ color: '#64748B', fontSize: 11, fontWeight: 700,
                      textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10 }}>
            Próximos a caducar
          </p>
          <div style={{ background: '#1A1D27', border: '1px solid #2D3247', borderRadius: 16, overflow: 'hidden' }}>
            {data.proximos_caducar.map((item, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '12px 16px',
                borderBottom: i < data.proximos_caducar.length - 1 ? '1px solid #1E2235' : 'none',
                background: i % 2 ? 'rgba(255,255,255,0.02)' : 'transparent'
              }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 10, flexShrink: 0,
                  background: item.dias <= 1 ? '#EF444420' : item.dias <= 3 ? '#F59E0B20' : '#10B98120',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 11, fontWeight: 800,
                  color: item.dias <= 1 ? '#EF4444' : item.dias <= 3 ? '#F59E0B' : '#10B981'
                }}>
                  {item.dias <= 0 ? '!' : `${item.dias}d`}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ color: 'white', fontSize: 13, fontWeight: 600,
                               overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {item.nombre}
                  </p>
                  <p style={{ color: '#64748B', fontSize: 11, marginTop: 2 }}>
                    {item.ubicacion || 'Sin ubicación'} · {item.cantidad} {item.unidad_medida}
                  </p>
                </div>
                <p style={{ color: '#94A3B8', fontSize: 11, flexShrink: 0 }}>
                  {item.fecha_caducidad
                    ? new Date(item.fecha_caducidad).toLocaleDateString('es-MX', { day:'2-digit', month:'short' })
                    : '—'}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
