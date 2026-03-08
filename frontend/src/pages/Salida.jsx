import { useState, useEffect } from 'react';
import { productosAPI, movimientosAPI, ubicacionesAPI } from '../services/api';
import Scanner from '../components/Scanner';
import toast from 'react-hot-toast';

export default function Salida() {
  const [scanner, setScanner]   = useState(false);
  const [producto, setProducto] = useState(null);
  const [busqueda, setBusqueda] = useState('');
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
    if (!producto) return toast.error('Selecciona un producto');
    setLoading(true);
    try {
      await movimientosAPI.salida({
        producto_id:     producto.id,
        cantidad:        parseFloat(form.cantidad),
        ubicacion_origen: form.ubicacion_origen || null,
        motivo:          form.motivo || 'Salida de inventario',
      });
      toast.success('✅ Salida registrada');
      setProducto(null); setBusqueda('');
      setForm({ cantidad: '', ubicacion_origen: '', motivo: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error al registrar');
    } finally { setLoading(false); }
  };

  return (
    <div style={{ maxWidth: 480, margin: '0 auto' }}>
      {scanner && <Scanner modo="SALIDA" onDetected={buscarProducto} onClose={() => setScanner(false)} />}

      <div style={{ marginBottom: 24 }}>
        <h1 style={{ color: 'white', fontSize: 24, fontWeight: 800, margin: 0 }}>Registrar Salida</h1>
        <p style={{ color: '#64748B', fontSize: 13, marginTop: 4 }}>Mercancía que sale del inventario</p>
      </div>

      <div style={{ background: '#1A1D27', border: '1px solid #2D3247', borderRadius: 16, padding: 20, marginBottom: 16 }}>
        <p style={{ color: 'white', fontSize: 13, fontWeight: 600, marginBottom: 12 }}>Seleccionar producto</p>
        <div style={{ display: 'flex', gap: 8 }}>
          <input value={busqueda} onChange={e => setBusqueda(e.target.value)}
                 onKeyDown={e => e.key === 'Enter' && buscarProducto(busqueda.trim())}
                 placeholder="Código o nombre..."
                 style={{
                   flex: 1, padding: '11px 14px', borderRadius: 10,
                   background: '#242838', border: '1px solid #2D3247',
                   color: 'white', fontSize: 13, outline: 'none'
                 }} />
          <button onClick={() => setScanner(true)} style={{
            padding: '11px 16px', borderRadius: 10, border: 'none',
            cursor: 'pointer', background: 'rgba(59,130,246,0.15)',
            color: '#60A5FA', fontSize: 18
          }}>📷</button>
        </div>
        {producto && (
          <div style={{
            marginTop: 12, padding: 12, borderRadius: 10,
            background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.3)'
          }}>
            <p style={{ color: 'white', fontWeight: 700, fontSize: 13 }}>{producto.nombre}</p>
            <p style={{ color: '#94A3B8', fontSize: 11, marginTop: 4 }}>
              Stock: <strong style={{ color: '#3B82F6' }}>{producto.stock_actual} {producto.unidad_medida}</strong>
            </p>
          </div>
        )}
      </div>

      {producto && (
        <form onSubmit={handleSubmit} style={{
          background: '#1A1D27', border: '1px solid #2D3247', borderRadius: 16, padding: 20
        }}>
          <div style={{ marginBottom: 12 }}>
            <label style={{ display: 'block', color: '#94A3B8', fontSize: 11, fontWeight: 600, marginBottom: 6 }}>
              Cantidad ({producto.unidad_medida}) *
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
          <div style={{ marginBottom: 12 }}>
            <label style={{ display: 'block', color: '#94A3B8', fontSize: 11, fontWeight: 600, marginBottom: 6 }}>
              Ubicación origen
            </label>
            <select value={form.ubicacion_origen}
                    onChange={e => setForm(f => ({...f, ubicacion_origen: e.target.value}))}
                    style={{
                      width: '100%', padding: '11px 14px', borderRadius: 10,
                      background: '#242838', border: '1px solid #2D3247',
                      color: 'white', fontSize: 13, outline: 'none'
                    }}>
              <option value="">Cualquier ubicación (FIFO automático)</option>
              {ubicaciones.map(u => <option key={u.id} value={u.id}>{u.nombre}</option>)}
            </select>
          </div>
          <div style={{ marginBottom: 20 }}>
            <label style={{ display: 'block', color: '#94A3B8', fontSize: 11, fontWeight: 600, marginBottom: 6 }}>
              Motivo
            </label>
            <input value={form.motivo} onChange={e => setForm(f => ({...f, motivo: e.target.value}))}
                   placeholder="Ej: Consumo en barra"
                   style={{
                     width: '100%', padding: '11px 14px', borderRadius: 10,
                     background: '#242838', border: '1px solid #2D3247',
                     color: 'white', fontSize: 13, outline: 'none', boxSizing: 'border-box'
                   }} />
          </div>
          <button type="submit" disabled={loading} style={{
            width: '100%', padding: 14, borderRadius: 12, border: 'none',
            background: loading ? '#374151' : 'linear-gradient(135deg, #3B82F6, #2563EB)',
            color: 'white', fontSize: 14, fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer'
          }}>
            {loading ? 'Registrando...' : '📤 Registrar Salida'}
          </button>
        </form>
      )}
    </div>
  );
}
