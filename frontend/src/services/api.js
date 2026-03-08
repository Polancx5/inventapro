import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('usuario');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

export const authAPI = {
  login: (email, password) => api.post('/auth/login', { email, password }),
};

export const productosAPI = {
  getAll:         (params = {}) => api.get('/productos', { params }),
  getByBarcode:   (codigo)       => api.get(`/productos/barcode/${codigo}`),
  getByCategoria: (categoria_id) => api.get('/productos', { params: { categoria_id, limit: 200 } }),
  crear:          (data)         => api.post('/productos', data),
  actualizar:     (id, data)     => api.put(`/productos/${id}`, data),
};

export const categoriasAPI = {
  getAll: () => api.get('/categorias'),
};

export const movimientosAPI = {
  entrada:   (data)   => api.post('/movimientos/entrada', data),
  salida:    (data)   => api.post('/movimientos/salida', data),
  merma:     (data)   => api.post('/movimientos/merma', data),
  historial: (params) => api.get('/movimientos', { params }),
};

export const dashboardAPI = {
  get: () => api.get('/dashboard'),
};

export const alertasAPI = {
  get: () => api.get('/alertas'),
};

export const lotesAPI = {
  getByProducto: (producto_id) => api.get(`/lotes?producto_id=${producto_id}`),
};

export const ubicacionesAPI = {
  getAll: () => api.get('/ubicaciones'),
};

export default api;
