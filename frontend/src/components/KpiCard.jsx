export default function KpiCard({ titulo, valor, subtitulo, icon: Icon, color = '#6366F1' }) {
  return (
    <div style={{
      background: '#1A1D27',
      border: '1px solid #2D3247',
      borderRadius: 16,
      padding: 20,
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      minHeight: 120,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <p style={{ color: '#64748B', fontSize: 11, fontWeight: 600,
                    textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          {titulo}
        </p>
        <div style={{ background: `${color}20`, borderRadius: 8, padding: 6 }}>
          <Icon size={16} color={color} />
        </div>
      </div>
      <div>
        <p style={{ color, fontSize: 30, fontWeight: 800, lineHeight: 1 }}>{valor}</p>
        <p style={{ color: '#475569', fontSize: 11, marginTop: 4 }}>{subtitulo}</p>
      </div>
    </div>
  );
}
