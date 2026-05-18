require('dotenv').config();
const express   = require('express');
const mongoose  = require('mongoose');
const cors      = require('cors');

const productRoutes  = require('./routes/products');
const categoryRoutes = require('./routes/categories');

const app = express();

// ── Middlewares ──────────────────────────────────────────────────
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());

// ── Rutas API ────────────────────────────────────────────────────
app.use('/api/products',   productRoutes);
app.use('/api/categories', categoryRoutes);

// Ruta raíz informativa
app.get('/', (req, res) => {
  res.json({ message: 'MercApp API v1.0', status: 'OK' });
});

// 404
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// Error handler global
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Error interno del servidor', detail: err.message });
});

// ── MongoDB + Servidor ───────────────────────────────────────────
const PORT      = process.env.PORT      || 3001;
const MONGO_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/mercapp';

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB conectado');
    app.listen(PORT, () =>
      console.log(`🚀 API corriendo en http://localhost:${PORT}`)
    );
  })
  .catch(err => {
    console.error('❌ Error MongoDB:', err.message);
    process.exit(1);
  });
