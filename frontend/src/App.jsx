import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout      from './components/Layout';
import Login       from './pages/Login';
import Dashboard   from './pages/Dashboard';
import Inventario  from './pages/Inventario';
import Entrada     from './pages/Entrada';
import Salida      from './pages/Salida';
import Merma       from './pages/Merma';
import Movimientos from './pages/Movimientos';
import Alertas     from './pages/Alertas';

function PrivateRoute({ children }) {
  const { usuario } = useAuth();
  return usuario ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#242838',
              color: '#F1F5F9',
              border: '1px solid #2D3247',
              borderRadius: 12,
            },
          }}
        />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<PrivateRoute><Layout /></PrivateRoute>}>
            <Route index                    element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard"         element={<Dashboard />} />
            <Route path="inventario"        element={<Inventario />} />
            <Route path="entrada"           element={<Entrada />} />
            <Route path="salida"            element={<Salida />} />
            <Route path="merma"             element={<Merma />} />
            <Route path="movimientos"       element={<Movimientos />} />
            <Route path="alertas"           element={<Alertas />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
