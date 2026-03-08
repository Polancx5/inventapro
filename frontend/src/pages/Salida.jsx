import { useState, useEffect } from 'react';
import { movimientosAPI, ubicacionesAPI } from '../services/api';
import ProductSelector from '../components/ProductSelector';
import toast from 'react-hot-toast';

export default function Salida() {
  const [producto, setProducto] = useState(null);
  const [ubicaciones, setUbicaciones] = useState([]);
  const [loading, setLoading]   = useState(false);
  const [form, setForm] = useState({ cantidad: '', ubicacion_origen: '', motivo: '' });

  useEffect(() => {
    ubicacionesAPI.getAll().then(r => setUbicaciones(r.data.data || []));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!producto) return toast.error('Selecciona un producto');
    setLoading(true);
    try {
      await movimientosAPI.salida({
        producto_id:      producto.id,
        cantidad:         parseFloat(form.cantidad),
        ubicacion_origen: form.ubicacion_origen || null,
        motivo:           form.motivo || 'Salida de inventario',
      });
      toast.success('✅ Salida registrada');
      setProducto(null);
      setForm({ cantidad: '', ubicacion_origen: '', motivo: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error al registrar');
    } finally { setLoading(false); }
  };

  const iS = {
    width: '100%', padding: '11px 14px', borderRadius: 10,
    background: '#242838', border: '1px solid #2D3247',
    color: 'white', fontSize: 13, outline: 'none', boxSizing: 'border-box'
  };

  return (
    <div style={{ maxWidth: 480, margin: '0 auto' }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ color: 'white', fontSize: 24, fontWeight: 800, margin: 0 }}>Registrar Salida</h1>
        <p style={{ color: '#64748B', fontSize: 13, marginTop: 4 }}>Mercancía que sale del inventario</p>
      </div>

      <div style={{ background: '#1A1D27', border: '1px solid #2D3247', borderRadius: 16, padding: 20, marginBottom: 16 }}>
        <p style={{ color: 'white', fontSize: 13, fontWeight: 600, marginBottom: 12 }}>Seleccionar producto</p>
        <ProductSelector modo="SALIDA" onSelect={setProducto} />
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
                   onChange={e => setForm(f => ({ ...f, cantidad: e.target.value }))}
                   placeholder="0" style={iS} />
          </div>

          <div style={{ marginBottom: 12 }}>
            <label style={{ display: 'block', color: '#94A3B8', fontSize: 11, fontWeight: 600, marginBottom: 6 }}>
              Ubicación origen
            </label>
            <select value={form.ubicacion_origen}
                    onChange={e => setForm(f => ({ ...f, ubicacion_origen: e.target.value }))}
                    style={iS}>
              <option value="">Cualquier ubicación (FIFO automático)</option>
              {ubicaciones.map(u => <option key={u.id} value={u.id}>{u.nombre}</option>)}
            </select>
          </div>

          <div style={{ marginBottom: 20 }}>
            <label style={{ display: 'block', color: '#94A3B8', fontSize: 11, fontWeight: 600, marginBottom: 6 }}>
              Motivo
            </label>
            <input value={form.motivo}
                   onChange={e => setForm(f => ({ ...f, motivo: e.target.value }))}
                   placeholder="Ej: Consumo en barra" style={iS} />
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
