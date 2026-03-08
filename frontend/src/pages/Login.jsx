import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function Login() {
  const [email, setEmail]       = useState('emiliano@xpressacafe.mx');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading]   = useState(false);
  const { login }   = useAuth();
  const navigate    = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(email, password);
      toast.success('¡Bienvenido!');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Credenciales incorrectas');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex',
      alignItems: 'center', justifyContent: 'center',
      background: '#0F1117', padding: 16
    }}>
      <div style={{ width: '100%', maxWidth: 380 }}>

        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{
            width: 64, height: 64, borderRadius: 20, margin: '0 auto 16px',
            background: 'linear-gradient(135deg, #6366F1, #8B5CF6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30
          }}>☕</div>
          <h1 style={{ color: 'white', fontSize: 28, fontWeight: 800, margin: 0 }}>
            InventaPro
          </h1>
          <p style={{ color: '#64748B', fontSize: 13, marginTop: 4 }}>
            Xpressa Café · Fresko Querétaro
          </p>
        </div>

        {/* Card */}
        <form onSubmit={handleSubmit} style={{
          background: '#1A1D27', border: '1px solid #2D3247',
          borderRadius: 20, padding: 28
        }}>
          <h2 style={{ color: 'white', fontSize: 18, fontWeight: 700, marginBottom: 24 }}>
            Iniciar sesión
          </h2>

          {/* Email */}
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', color: '#94A3B8', fontSize: 12,
                            fontWeight: 600, marginBottom: 6 }}>
              Correo electrónico
            </label>
            <input
              type="email" required value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="tu@email.com"
              style={{
                width: '100%', padding: '12px 14px', borderRadius: 12,
                background: '#242838', border: '1px solid #2D3247',
                color: 'white', fontSize: 14, outline: 'none',
                boxSizing: 'border-box'
              }}
            />
          </div>

          {/* Password */}
          <div style={{ marginBottom: 28 }}>
            <label style={{ display: 'block', color: '#94A3B8', fontSize: 12,
                            fontWeight: 600, marginBottom: 6 }}>
              Contraseña
            </label>
            <div style={{ position: 'relative' }}>
              <input
                type={showPass ? 'text' : 'password'} required value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                style={{
                  width: '100%', padding: '12px 44px 12px 14px', borderRadius: 12,
                  background: '#242838', border: '1px solid #2D3247',
                  color: 'white', fontSize: 14, outline: 'none',
                  boxSizing: 'border-box'
                }}
              />
              <button type="button" onClick={() => setShowPass(!showPass)} style={{
                position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
                background: 'none', border: 'none', cursor: 'pointer',
                color: '#64748B', fontSize: 16
              }}>
                {showPass ? '🙈' : '👁️'}
              </button>
            </div>
          </div>

          <button type="submit" disabled={loading} style={{
            width: '100%', padding: '13px', borderRadius: 12, border: 'none',
            background: loading ? '#374151' : 'linear-gradient(135deg, #6366F1, #8B5CF6)',
            color: 'white', fontSize: 14, fontWeight: 700,
            cursor: loading ? 'not-allowed' : 'pointer'
          }}>
            {loading ? 'Ingresando...' : 'Entrar →'}
          </button>
        </form>
      </div>
    </div>
  );
}
