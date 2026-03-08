import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const links = [
  { to: '/dashboard',   label: 'Dashboard',    emoji: '📊' },
  { to: '/inventario',  label: 'Inventario',   emoji: '📦' },
  { to: '/entrada',     label: 'Entrada',      emoji: '📥', color: '#10B981' },
  { to: '/salida',      label: 'Salida',       emoji: '📤', color: '#3B82F6' },
  { to: '/merma',       label: 'Merma',        emoji: '🗑️', color: '#EF4444' },
  { to: '/movimientos', label: 'Movimientos',  emoji: '📋' },
  { to: '/alertas',     label: 'Alertas',      emoji: '🔔', color: '#F59E0B' },
];

export default function Sidebar({ onClose }) {
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div style={{
      width: 240, height: '100%', display: 'flex', flexDirection: 'column',
      background: '#1A1D27', borderRight: '1px solid #2D3247'
    }}>
      {/* Logo */}
      <div style={{
        padding: '20px 16px', borderBottom: '1px solid #2D3247',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 12,
            background: 'linear-gradient(135deg, #6366F1, #8B5CF6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 18
          }}>☕</div>
          <div>
            <p style={{ color: 'white', fontWeight: 700, fontSize: 13, lineHeight: 1.2 }}>
              Xpressa Café
            </p>
            <p style={{ color: '#475569', fontSize: 10 }}>Fresko Querétaro</p>
          </div>
        </div>
        {onClose && (
          <button onClick={onClose} style={{
            background: 'none', border: 'none', cursor: 'pointer',
            color: '#64748B', fontSize: 18
          }}>✕</button>
        )}
      </div>

      {/* Links */}
      <nav style={{ flex: 1, padding: '12px 10px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 2 }}>
        {links.map(({ to, label, emoji, color }) => (
          <NavLink key={to} to={to} onClick={onClose}
            style={({ isActive }) => ({
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '10px 12px', borderRadius: 12,
              textDecoration: 'none', fontSize: 13, fontWeight: 500,
              transition: 'all 0.15s',
              background: isActive ? 'rgba(99,102,241,0.15)' : 'transparent',
              color: isActive ? '#818CF8' : '#94A3B8',
              border: isActive ? '1px solid rgba(99,102,241,0.3)' : '1px solid transparent',
            })}>
            <span style={{ fontSize: 16 }}>{emoji}</span>
            {label}
          </NavLink>
        ))}
      </nav>

      {/* Usuario */}
      <div style={{ padding: 10, borderTop: '1px solid #2D3247' }}>
        <div style={{
          background: '#242838', borderRadius: 12, padding: '10px 12px',
          display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6
        }}>
          <div style={{
            width: 32, height: 32, borderRadius: '50%',
            background: 'linear-gradient(135deg, #6366F1, #8B5CF6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'white', fontSize: 12, fontWeight: 700, flexShrink: 0
          }}>
            {usuario?.nombre?.charAt(0)?.toUpperCase()}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ color: 'white', fontSize: 12, fontWeight: 600,
                        overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {usuario?.nombre}
            </p>
            <p style={{ color: '#475569', fontSize: 10 }}>{usuario?.rol}</p>
          </div>
        </div>
        <button onClick={handleLogout} style={{
          width: '100%', background: 'none', border: 'none', cursor: 'pointer',
          color: '#64748B', fontSize: 12, padding: '8px 12px', borderRadius: 10,
          textAlign: 'left', display: 'flex', alignItems: 'center', gap: 8,
          transition: 'all 0.15s',
        }}
          onMouseEnter={e => e.target.style.color = '#EF4444'}
          onMouseLeave={e => e.target.style.color = '#64748B'}>
          🚪 Cerrar sesión
        </button>
      </div>
    </div>
  );
}
