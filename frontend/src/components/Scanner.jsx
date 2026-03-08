import { useEffect, useRef, useState } from 'react';
import { Html5Qrcode } from 'html5-qrcode';

const COLORES = {
  BUSCAR:  '#6366F1',
  ENTRADA: '#10B981',
  SALIDA:  '#3B82F6',
  MERMA:   '#EF4444',
};

export default function Scanner({ onDetected, onClose, modo = 'BUSCAR' }) {
  const html5QrRef = useRef(null);
  const [detectado, setDetectado] = useState(false);
  const [error, setError] = useState(null);
  const color = COLORES[modo] || '#6366F1';

  useEffect(() => {
    const html5QrCode = new Html5Qrcode('qr-reader-container');
    html5QrRef.current = html5QrCode;

    html5QrCode.start(
      { facingMode: 'environment' },
      { fps: 10, qrbox: { width: 260, height: 100 } },
      (texto) => {
        if (detectado) return;
        setDetectado(true);
        onDetected(texto);
        setTimeout(() => setDetectado(false), 2000);
      },
      () => {}
    ).catch(() => {
      setError('No se pudo acceder a la cámara. Verifica los permisos del navegador.');
    });

    return () => {
      html5QrCode.stop().catch(() => {});
    };
  }, []);

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 50,
      background: 'rgba(0,0,0,0.85)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16
    }}>
      <div style={{
        width: '100%', maxWidth: 360,
        background: '#1A1D27',
        border: '1px solid #2D3247',
        borderRadius: 20, overflow: 'hidden'
      }}>
        {/* Header */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '14px 16px', borderBottom: '1px solid #2D3247'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{
              padding: '3px 10px', borderRadius: 8, fontSize: 11, fontWeight: 700,
              background: `${color}20`, color, border: `1px solid ${color}50`
            }}>{modo}</span>
            <span style={{ color: '#F1F5F9', fontSize: 14, fontWeight: 500 }}>
              Escanear código
            </span>
          </div>
          <button onClick={onClose} style={{
            background: 'none', border: 'none', cursor: 'pointer',
            color: '#64748B', fontSize: 20, lineHeight: 1, padding: 4
          }}>✕</button>
        </div>

        {/* Cámara */}
        <div style={{ position: 'relative' }}>
          <div id="qr-reader-container" style={{ width: '100%' }} />
          {detectado && (
            <div style={{
              position: 'absolute', inset: 0,
              background: `${color}30`,
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <span style={{
                background: color, color: 'white',
                padding: '8px 20px', borderRadius: 20,
                fontWeight: 700, fontSize: 14
              }}>✓ Detectado</span>
            </div>
          )}
        </div>

        {/* Error o instrucción */}
        <div style={{ padding: '12px 16px', textAlign: 'center' }}>
          {error
            ? <p style={{ color: '#EF4444', fontSize: 12 }}>{error}</p>
            : <p style={{ color: '#64748B', fontSize: 12 }}>
                Apunta la cámara al código de barras del producto
              </p>
          }
        </div>
      </div>
    </div>
  );
}
