import { useState, useEffect } from 'react';
import { productosAPI, movimientosAPI, ubicacionesAPI } from '../services/api';
import Scanner from '../components/Scanner';
import toast from 'react-hot-toast';

const MOTIVOS = ['Producto vencido','Producto dañado','Derrame / accidente','Error de preparación','Producto robado','Otro'];

export default function Merma() {
  const [scanner, setScanner]   = useState(false);
  const [producto, setProducto] = useState(null);
  const [ubicaciones, setUbicaciones] = useState([]);
  const [loading, setLoading]   = useState(false);
  const [form, setForm] = useState({ cantidad: '', ubicacion_origen: '', motivo: '' });

  useEffect(() => {
    ubicacionesAPI.getAll().then(r => setUbicaciones(r.data.data));
  }, []);

  const buscarProducto = async (codigo) => {
    try {
      const res = await productosAPI.getByBarcode(codigo);
      setProducto(res.data.data);
      setScanner(false);
      toast.success(`✅ ${res.data.data.nombre}`);
    } catch { toast.error('Producto no encontrado'); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!producto) return toast.error('Escanea un producto primero');
    if (!form.motivo) return toast.error('Selecciona el motivo de la merma');
    setLoading(true);
    try {
      await movimientosAPI.merma({
        producto_id:     producto.id,
        cantidad:        parseFloat(form.cantidad),
        ubicacion_origen: form.ubicacion_origen || null,
        motivo:          form.motivo,
      });
      toast.success('✅ Merma registrada');
      setProducto(null);
      setForm({ cantidad: '', ubicacion_origen: '', motivo: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error al registrar');
    } finally { setLoading(false); }
  };

  return (
    <div style={{ maxWidth: 480, margin: '0 auto' }}>
      {scanner && <Scanner modo="MERMA" onDetected={buscarProducto} onClose={() => setScanner(false)} />}

      <div style={{ marginBottom: 24 }}>
        <h1 style={{ color: 'white', fontSize: 24, fontWeight: 800, margin: 0 }}>Registrar Merma</h1>
        <p style={{ color: '#64748B', fontSize: 13, marginTop: 4 }}>Productos dañados, vencidos o perdidos</p>
      </div>

      {/* Advertencia */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '10px 14px', borderRadius: 10, marginBottom: 16,
        background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.25)'
      }}>
        <span style={{ fontSize: 16 }}>⚠️</span>
        <p style={{ color: '#FCA5A5', fontSize: 12 }}>
          Esta acción descuenta stock permanentemente y queda en el historial
        </p>
      </div>

      {/* Escanear */}
      <div style={{ background: '#1A1D27', border: '1px solid #2D3247', borderRadius: 16, padding: 20, marginBottom: 16 }}>
        <button onClick={() => setScanner(true)} style={{
          width: '100%', padding: 18, borderRadius: 12, cursor: 'pointer',
          background: 'rgba(239,68,68,0.08)', border: '2px dashed rgba(239,68,68,0.35)',
          color: '#FCA5A5', fontSize: 14, fontWeight: 600,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10
        }}>
          <span style={{ fontSize: 22 }}>📷</span>
          Escanear producto a mermar
        </button>
        {producto && (
          <div style={{
            marginTop: 12, padding: 12, borderRadius: 10,
            background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)'
          }}>
            <p style={{ color: 'white', fontWeight: 700, fontSize: 13 }}>{producto.nombre}</p>
            <p style={{ color: '#FCA5A5', fontSize: 11, marginTop: 4 }}>
              Stock actual: <strong>{producto.stock_actual} {producto.unidad_medida}</strong>
            </p>
          </div>
        )}
      </div>

      {producto && (
        <form onSubmit={handleSubmit} style={{
          background: '#1A1D27', border: '1px solid #2D3247', borderRadius: 16, padding: 20
        }}>
          {/* Motivo */}
          <div style={{ marginBottom: 14 }}>
            <label style={{ display: 'block', color: '#94A3B8', fontSize: 11, fontWeight: 600, marginBottom: 8 }}>
              Motivo de la merma *
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
              {MOTIVOS.map(m => (
                <button key={m} type="button" onClick={() => setForm(f => ({...f, motivo: m}))}
                        style={{
                          padding: '8px 10px', borderRadius: 8, cursor: 'pointer',
                          fontSize: 11, fontWeight: 500, textAlign: 'left', border: 'none',
                          background: form.motivo === m ? 'rgba(239,68,68,0.2)' : '#242838',
                          color: form.motivo === m ? '#FCA5A5' : '#94A3B8',
                          outline: form.motivo === m ? '1px solid rgba(239,68,68,0.5)' : 'none'
                        }}>
                  {m}
                </button>
              ))}
            </div>
          </div>

          {/* Cantidad */}
          <div style={{ marginBottom: 12 }}>
            <label style={{ display: 'block', color: '#94A3B8', fontSize: 11, fontWeight: 600, marginBottom: 6 }}>
              Cantidad a mermar ({producto.unidad_medida}) *
            </label>
            <input type="number" required min="0.1" step="0.1" value={form.cantidad}
                   onChange={e => setForm(f => ({...f, cantidad: e.target.value}))}
                   placeholder="0"
                   style={{
                     width: '100%', padding: '11px 14px', borderRadius: 10,
                     background: '#242838', border: '1px solid #2D3247',
                     color: 'white', fontSize: 13, outline: 'none', boxSizing: 'border-box'
                   }} />
          </div>

          {/* Ubicación */}
          <div style={{ marginBottom: 20 }}>
            <label style={{ display: 'block', color: '#94A3B8', fontSize: 11, fontWeight: 600, marginBottom: 6 }}>
              Ubicación
            </label>
            <select value={form.ubicacion_origen}
                    onChange={e => setForm(f => ({...f, ubicacion_origen: e.target.value}))}
                    style={{
                      width: '100%', padding: '11px 14px', borderRadius: 10,
                      background: '#242838', border: '1px solid #2D3247',
                      color: 'white', fontSize: 13, outline: 'none'
                    }}>
              <option value="">Seleccionar ubicación</option>
              {ubicaciones.map(u => <option key={u.id} value={u.id}>{u.nombre}</option>)}
            </select>
          </div>

          <button type="submit" disabled={loading} style={{
            width: '100%', padding: 14, borderRadius: 12, border: 'none',
            background: loading ? '#374151' : 'linear-gradient(135deg, #EF4444, #DC2626)',
            color: 'white', fontSize: 14, fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer'
          }}>
            {loading ? 'Registrando...' : '🗑️ Confirmar Merma'}
          </button>
        </form>
      )}
    </div>
  );
}
