import { useState, useEffect } from 'react';
import { productosAPI, categoriasAPI } from '../services/api';
import Scanner from './Scanner';
import toast from 'react-hot-toast';

export default function ProductSelector({ onSelect, modo = 'ENTRADA' }) {
  const [tab, setTab]         = useState('categoria');
  const [categorias, setCat]  = useState([]);
  const [catId, setCatId]     = useState('');
  const [productos, setProds] = useState([]);
  const [loadingP, setLP]     = useState(false);
  const [codigo, setCodigo]   = useState('');
  const [scanner, setScanner] = useState(false);
  const [elegido, setElegido] = useState(null);

  const COLOR = modo === 'ENTRADA' ? '#10B981' : modo === 'SALIDA' ? '#3B82F6' : '#EF4444';
  const RGBA  = modo === 'ENTRADA' ? '16,185,129' : modo === 'SALIDA' ? '59,130,246' : '239,68,68';

  useEffect(() => {
    categoriasAPI.getAll()
      .then(r => setCat(r.data.data || []))
      .catch(() => toast.error('Error al cargar categorías'));
  }, []);

  const handleCatChange = async (e) => {
    const id = e.target.value;
    setCatId(id);
    setProds([]);
    if (!id) return;
    setLP(true);
    try {
      const r = await productosAPI.getByCategoria(id);
      const d = r.data.data;
      setProds(Array.isArray(d) ? d : d?.productos || []);
    } catch {
      toast.error('Error al cargar productos');
    } finally {
      setLP(false);
    }
  };

  const buscarCodigo = async (c) => {
    if (!c?.trim()) return;
    try {
      const { data } = await productosAPI.getByBarcode(c.trim());
      confirmar(data.data);
      setScanner(false);
    } catch { toast.error('Producto no encontrado'); }
  };

  const confirmar = (p) => { setElegido(p); onSelect(p); };
  const limpiar   = () => { setElegido(null); onSelect(null); setCatId(''); setCodigo(''); setProds([]); };

  const base = {
    padding: '11px 14px', borderRadius: 10, background: '#242838',
    border: '1px solid #2D3247', color: 'white', fontSize: 13,
    outline: 'none', width: '100%', boxSizing: 'border-box'
  };

  if (elegido) return (
    <div style={{
      padding: 14, borderRadius: 12,
      background: `rgba(${RGBA},0.1)`, border: `1px solid rgba(${RGBA},0.3)`,
      display: 'flex', justifyContent: 'space-between', alignItems: 'center'
    }}>
      <div>
        <p style={{ color: 'white', fontWeight: 700, fontSize: 14, margin: 0 }}>
          {elegido.nombre}
        </p>
        <p style={{ color: '#94A3B8', fontSize: 11, marginTop: 3 }}>
          Stock: <strong style={{ color: COLOR }}>{elegido.stock_actual} {elegido.unidad_medida}</strong>
          {elegido.codigo_barras ? ` · ${elegido.codigo_barras}` : ''}
        </p>
      </div>
      <button onClick={limpiar} style={{
        background: 'rgba(255,255,255,0.07)', border: 'none', borderRadius: 8,
        color: '#94A3B8', fontSize: 12, padding: '6px 12px', cursor: 'pointer'
      }}>
        Cambiar
      </button>
    </div>
  );

  return (
    <div>
      {scanner && (
        <Scanner modo={modo} onDetected={buscarCodigo} onClose={() => setScanner(false)} />
      )}

      <div style={{ display: 'flex', gap: 6, marginBottom: 12 }}>
        {[['categoria', '📂 Por categoría'], ['codigo', '🔍 Por código']].map(([k, l]) => (
          <button key={k} type="button" onClick={() => setTab(k)} style={{
            flex: 1, padding: '9px 0', borderRadius: 10, border: 'none',
            cursor: 'pointer', fontSize: 12, fontWeight: 600,
            background: tab === k ? `rgba(${RGBA},0.15)` : '#242838',
            color:      tab === k ? COLOR : '#64748B',
            outline:    tab === k ? `1px solid rgba(${RGBA},0.4)` : 'none'
          }}>{l}</button>
        ))}
      </div>

      {tab === 'categoria' && (
        <>
          <select value={catId} onChange={handleCatChange}
                  style={{ ...base, marginBottom: 8 }}>
            <option value="">— Selecciona una categoría —</option>
            {categorias.map(c => (
              <option key={c.id} value={c.id}>{c.nombre}</option>
            ))}
          </select>

          {loadingP && (
            <p style={{ color: '#64748B', fontSize: 12, textAlign: 'center', padding: 10 }}>
              Cargando...
            </p>
          )}

          {productos.length > 0 && (
            <div style={{ maxHeight: 220, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 5 }}>
              {productos.map(p => (
                <button key={p.id} type="button" onClick={() => confirmar(p)} style={{
                  padding: '10px 14px', borderRadius: 10,
                  border: '1px solid #2D3247', background: '#242838',
                  cursor: 'pointer', textAlign: 'left',
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                }}>
                  <span style={{ color: 'white', fontSize: 13 }}>{p.nombre}</span>
                  <span style={{ color: COLOR, fontSize: 12, fontWeight: 700, marginLeft: 8, whiteSpace: 'nowrap' }}>
                    {p.stock_actual} {p.unidad_medida}
                  </span>
                </button>
              ))}
            </div>
          )}

          {catId && !loadingP && productos.length === 0 && (
            <p style={{ color: '#64748B', fontSize: 12, textAlign: 'center', padding: 10 }}>
              Sin productos en esta categoría
            </p>
          )}
        </>
      )}

      {tab === 'codigo' && (
        <div style={{ display: 'flex', gap: 8 }}>
          <input value={codigo} onChange={e => setCodigo(e.target.value)}
                 onKeyDown={e => e.key === 'Enter' && buscarCodigo(codigo)}
                 placeholder="Código de barras..."
                 style={{ ...base, flex: 1 }} />
          <button type="button" onClick={() => buscarCodigo(codigo)} style={{
            padding: '11px 14px', borderRadius: 10, border: 'none', cursor: 'pointer',
            background: `rgba(${RGBA},0.15)`, color: COLOR, fontWeight: 600, fontSize: 13
          }}>Buscar</button>
          <button type="button" onClick={() => setScanner(true)} style={{
            padding: '11px 14px', borderRadius: 10, border: 'none', cursor: 'pointer',
            background: 'rgba(99,102,241,0.15)', color: '#818CF8', fontSize: 18
          }}>📷</button>
        </div>
      )}
    </div>
  );
}
