import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', background: '#0F1117' }}>

      {/* Sidebar desktop */}
      <div style={{ display: 'none' }} className="md-sidebar">
        <Sidebar />
      </div>

      {/* Sidebar siempre visible en pantallas grandes */}
      <div style={{
        flexShrink: 0,
        display: window.innerWidth >= 768 ? 'flex' : 'none'
      }}>
        <Sidebar />
      </div>

      {/* Sidebar mobile overlay */}
      {sidebarOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex' }}>
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.6)' }}
               onClick={() => setSidebarOpen(false)} />
          <div style={{ position: 'relative', zIndex: 10 }}>
            <Sidebar onClose={() => setSidebarOpen(false)} />
          </div>
        </div>
      )}

      {/* Contenido principal */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>

        {/* Header mobile */}
        <div style={{
          display: window.innerWidth < 768 ? 'flex' : 'none',
          alignItems: 'center', gap: 12, padding: '12px 16px',
          background: '#1A1D27', borderBottom: '1px solid #2D3247'
        }}>
          <button onClick={() => setSidebarOpen(true)} style={{
            background: 'none', border: 'none', cursor: 'pointer',
            color: '#94A3B8', fontSize: 20
          }}>☰</button>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{
              width: 28, height: 28, borderRadius: 8,
              background: 'linear-gradient(135deg, #6366F1, #8B5CF6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14
            }}>☕</div>
            <span style={{ color: 'white', fontWeight: 700, fontSize: 14 }}>Xpressa Café</span>
          </div>
        </div>

        <main style={{ flex: 1, overflowY: 'auto', padding: '24px' }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
