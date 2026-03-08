import { useState, useEffect } from 'react';
import { movimientosAPI, ubicacionesAPI } from '../services/api';
import ProductSelector from '../components/ProductSelector';
import toast from 'react-hot-toast';

export default function Entrada() {
  const [producto, setProducto]   = useState(null);
  const [ubicaciones, setUbicaciones] = useState([]);
  const [loading, setLoading]     = useState(false);
  const [form, setForm] = useState({
    cantidad: '', presentacion_id: '', ubicacion_destino: '',
    fecha_caducidad: '', costo_unitario: '', motivo: ''
  });

  useEffect(() => {
    ubicacionesAPI.getAll().then(r => setUbicaciones(r.data.data || []));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!producto) return toast.error('Selecciona un producto primero');
    setLoading(true);
    try {
      await movimientosAPI.entrada({
        producto_id:       producto.id,
        cantidad:          parseFloat(form.cantidad),
        presentacion_id:   form.presentacion_id   || null,
        ubicacion_destino: form.ubicacion_destino || null,
        fecha_caducidad:   form.fecha_caducidad   || null,
        costo_unitario:    form.costo_unitario ? parseFloat(form.costo_unitario) : null,
        motivo:            form.motivo            || 'Entrada de mercancía',
      });
      toast.success('✅ Entrada registrada correctamente');
      setProducto(null);
      setForm({ cantidad: '', presentacion_id: '', ubicacion_destino: '',
                fecha_caducidad: '', costo_unitario: '', motivo: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error al registrar');
    } finally { setLoading(false); }
  };

  const input = (placeholder, key, type = 'text', extra = {}) => (
    <input type={type} placeholder={placeholder} value={form[key]}
           onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
           style={{
             width: '100%', padding: '11px 14px', borderRadius: 10,
             background: '#242838', border: '1px solid #2D3247',
             color: 'white', fontSize: 13, outline: 'none', boxSizing: 'border-box'
           }} {...extra} />
  );

  return (
    <div style={{ maxWidth: 480, margin: '0 auto' }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ color: 'white', fontSize: 24, fontWeight: 800, margin: 0 }}>Registrar Entrada</h1>
        <p style={{ color: '#64748B', fontSize: 13, marginTop: 4 }}>Mercancía que entra al inventario</p>
      </div>

      {/* Seleccionar producto */}
      <div style={{ background: '#1A1D27', border: '1px solid #2D3247', borderRadius: 16, padding: 20, marginBottom: 16 }}>
        <p style={{ color: 'white', fontSize: 13, fontWeight: 600, marginBottom: 12 }}>
          1. Seleccionar producto
        </p>
        <ProductSelector modo="ENTRADA" onSelect={setProducto} />
      </div>

      {/* Formulario */}
      {producto && (
        <form onSubmit={handleSubmit} style={{
          background: '#1A1D27', border: '1px solid #2D3247', borderRadius: 16, padding: 20
        }}>
          <p style={{ color: 'white', fontSize: 13, fontWeight: 600, marginBottom: 16 }}>
            2. Detalles de la entrada
          </p>

          {producto.presentaciones?.length > 0 && (
            <div style={{ marginBottom: 12 }}>
              <label style={{ display: 'block', color: '#94A3B8', fontSize: 11, fontWeight: 600, marginBottom: 6 }}>
                Presentación (opcional)
              </label>
              <select value={form.presentacion_id}
                      onChange={e => setForm(f => ({ ...f, presentacion_id: e.target.value }))}
                      style={{
                        width: '100%', padding: '11px 14px', borderRadius: 10,
                        background: '#242838', border: '1px solid #2D3247',
                        color: 'white', fontSize: 13, outline: 'none'
                      }}>
                <option value="">Unidades sueltas</option>
                {producto.presentaciones.map(p => (
                  <option key={p.id} value={p.id}>{p.nombre} ({p.unidades} unidades)</option>
                ))}
              </select>
            </div>
          )}

          <div style={{ marginBottom: 12 }}>
            <label style={{ display: 'block', color: '#94A3B8', fontSize: 11, fontWeight: 600, marginBottom: 6 }}>
              Cantidad * {form.presentacion_id ? '(cajas)' : `(${producto.unidad_medida})`}
            </label>
            {input('0', 'cantidad', 'number', { min: '0.1', step: '0.1', required: true })}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 12 }}>
            <div>
              <label style={{ display: 'block', color: '#94A3B8', fontSize: 11, fontWeight: 600, marginBottom: 6 }}>
                Ubicación destino
              </label>
              <select value={form.ubicacion_destino}
                      onChange={e => setForm(f => ({ ...f, ubicacion_destino: e.target.value }))}
                      style={{
                        width: '100%', padding: '11px 10px', borderRadius: 10,
                        background: '#242838', border: '1px solid #2D3247',
                        color: 'white', fontSize: 12, outline: 'none'
                      }}>
                <option value="">Sin asignar</option>
                {ubicaciones.map(u => <option key={u.id} value={u.id}>{u.nombre}</option>)}
              </select>
            </div>
            <div>
              <label style={{ display: 'block', color: '#94A3B8', fontSize: 11, fontWeight: 600, marginBottom: 6 }}>
                Fecha caducidad
              </label>
              {input('', 'fecha_caducidad', 'date')}
            </div>
          </div>

          <div style={{ marginBottom: 12 }}>
            <label style={{ display: 'block', color: '#94A3B8', fontSize: 11, fontWeight: 600, marginBottom: 6 }}>
              Costo unitario (opcional)
            </label>
            {input('$0.00', 'costo_unitario', 'number', { min: '0', step: '0.01' })}
          </div>

          <div style={{ marginBottom: 20 }}>
            <label style={{ display: 'block', color: '#94A3B8', fontSize: 11, fontWeight: 600, marginBottom: 6 }}>
              Referencia / Motivo
            </label>
            {input('Ej: Pedido semanal', 'motivo')}
          </div>

          <button type="submit" disabled={loading} style={{
            width: '100%', padding: 14, borderRadius: 12, border: 'none',
            background: loading ? '#374151' : 'linear-gradient(135deg, #10B981, #059669)',
            color: 'white', fontSize: 14, fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer'
          }}>
            {loading ? 'Registrando...' : '📥 Registrar Entrada'}
          </button>
        </form>
      )}
    </div>
  );
}
