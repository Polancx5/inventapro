import { useState, useEffect } from 'react';
import { productosAPI, movimientosAPI, ubicacionesAPI } from '../services/api';
import Scanner from '../components/Scanner';
import toast from 'react-hot-toast';

export default function Entrada() {
  const [scanner, setScanner]     = useState(false);
  const [producto, setProducto]   = useState(null);
  const [busqueda, setBusqueda]   = useState('');
  const [ubicaciones, setUbicaciones] = useState([]);
  const [loading, setLoading]     = useState(false);
  const [form, setForm] = useState({
    cantidad: '', presentacion_id: '', ubicacion_destino: '',
    fecha_caducidad: '', costo_unitario: '', motivo: ''
  });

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
      setProducto(null); setBusqueda('');
      setForm({ cantidad:'', presentacion_id:'', ubicacion_destino:'',
                fecha_caducidad:'', costo_unitario:'', motivo:'' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error al registrar');
    } finally { setLoading(false); }
  };

  const input = (placeholder, key, type = 'text', extra = {}) => (
    <input type={type} placeholder={placeholder} value={form[key]}
           onChange={e => setForm(f => ({...f, [key]: e.target.value}))}
           style={{
             width: '100%', padding: '11px 14px', borderRadius: 10,
             background: '#242838', border: '1px solid #2D3247',
             color: 'white', fontSize: 13, outline: 'none', boxSizing: 'border-box'
           }} {...extra} />
  );

  return (
    <div style={{ maxWidth: 480, margin: '0 auto' }}>
      {scanner && <Scanner modo="ENTRADA" onDetected={buscarProducto} onClose={() => setScanner(false)} />}

      <div style={{ marginBottom: 24 }}>
        <h1 style={{ color: 'white', fontSize: 24, fontWeight: 800, margin: 0 }}>Registrar Entrada</h1>
        <p style={{ color: '#64748B', fontSize: 13, marginTop: 4 }}>Mercancía que entra al inventario</p>
      </div>

      {/* Buscar producto */}
      <div style={{ background: '#1A1D27', border: '1px solid #2D3247', borderRadius: 16, padding: 20, marginBottom: 16 }}>
        <p style={{ color: 'white', fontSize: 13, fontWeight: 600, marginBottom: 12 }}>
          1. Seleccionar producto
        </p>
        <div style={{ display: 'flex', gap: 8 }}>
          <input value={busqueda} onChange={e => setBusqueda(e.target.value)}
                 onKeyDown={e => e.key === 'Enter' && buscarProducto(busqueda.trim())}
                 placeholder="Código de barras o nombre..."
                 style={{
                   flex: 1, padding: '11px 14px', borderRadius: 10,
                   background: '#242838', border: '1px solid #2D3247',
                   color: 'white', fontSize: 13, outline: 'none'
                 }} />
          <button onClick={() => setScanner(true)} style={{
            padding: '11px 16px', borderRadius: 10, border: 'none', cursor: 'pointer',
            background: 'rgba(99,102,241,0.15)', color: '#818CF8', fontSize: 18
          }}>📷</button>
        </div>

        {producto && (
          <div style={{
            marginTop: 12, padding: 12, borderRadius: 10,
            background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)'
          }}>
            <p style={{ color: 'white', fontWeight: 700, fontSize: 13 }}>{producto.nombre}</p>
            <p style={{ color: '#94A3B8', fontSize: 11, marginTop: 4 }}>
              Stock actual: <strong style={{ color: '#10B981' }}>{producto.stock_actual} {producto.unidad_medida}</strong>
              {' · '}{producto.codigo_barras}
            </p>
          </div>
        )}
      </div>

      {/* Formulario */}
      {producto && (
        <form onSubmit={handleSubmit} style={{
          background: '#1A1D27', border: '1px solid #2D3247', borderRadius: 16, padding: 20
        }}>
          <p style={{ color: 'white', fontSize: 13, fontWeight: 600, marginBottom: 16 }}>
            2. Detalles de la entrada
          </p>

          {/* Presentación */}
          {producto.presentaciones?.length > 0 && (
            <div style={{ marginBottom: 12 }}>
              <label style={{ display: 'block', color: '#94A3B8', fontSize: 11, fontWeight: 600, marginBottom: 6 }}>
                Presentación (opcional)
              </label>
              <select value={form.presentacion_id}
                      onChange={e => setForm(f => ({...f, presentacion_id: e.target.value}))}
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

          {/* Cantidad */}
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
                      onChange={e => setForm(f => ({...f, ubicacion_destino: e.target.value}))}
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
