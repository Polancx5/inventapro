require('dotenv').config();
const express = require('express');
const cors    = require('cors');
const helmet  = require('helmet');
const morgan  = require('morgan');

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/health', (_, res) =>
  res.json({ status: 'OK', app: 'InventaPro', version: '1.0.0' })
);

app.use('/api/auth',        require('./modules/auth/auth.routes'));
app.use('/api/categorias',  require('./modules/categorias/categorias.routes')); // 👈 nueva
app.use('/api/productos',   require('./modules/productos/productos.routes'));
app.use('/api/movimientos', require('./modules/movimientos/movimientos.routes'));
app.use('/api/dashboard',   require('./modules/dashboard/dashboard.routes'));
app.use('/api/alertas',     require('./modules/alertas/alertas.routes'));
app.use('/api/lotes',       require('./modules/lotes/lotes.routes'));
app.use('/api/ubicaciones', require('./modules/ubicaciones/ubicaciones.routes'));

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: err.message });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () =>
  console.log(`🚀 InventaPro API corriendo en http://localhost:${PORT}`)
);
