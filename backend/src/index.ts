import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import authRoutes from './routes/aut';
import { authenticateJWT } from './middleware/auth';

const app = express();
const PORT = 5000;

// Middlewares
app.use(cors());
app.use(express.json());

// Conexión a MongoDB
const MONGO_URI = 'mongodb://admin:secret@localhost:27017/testdb?authSource=admin';
mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));
// Rutas de auth
app.use('/api/auth', authRoutes);

// Ruta protegida de prueba
app.get('/api/Validartoken', authenticateJWT, (req, res) => {
  res.json({ message: 'This is protected data', user: (req as any).user });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));