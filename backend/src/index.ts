// ============================================================
// Nexus Dashboard - Express Application Entry Point
// ============================================================

import 'dotenv/config';
import express from 'express';
import cors from 'cors';

import authRoutes from './routes/auth.routes';
import recordsRoutes from './routes/records.routes';
import usersRoutes from './routes/users.routes';

const app = express();
const PORT = parseInt(process.env['PORT'] || '3000', 10);

// ── Middleware ────────────────────────────────────────────────
app.use(cors({ origin: 'http://localhost:4200', credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logger (dev only)
if (process.env['NODE_ENV'] === 'development') {
  app.use((req, _res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
    next();
  });
}

// ── API Routes ───────────────────────────────────────────────
app.use('/api/auth', authRoutes);
app.use('/api/records', recordsRoutes);
app.use('/api/users', usersRoutes);

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString(), service: 'Nexus API' });
});

// 404 handler
app.use((_req, res) => {
  res.status(404).json({ success: false, error: 'Route not found.' });
});

// ── Start Server ─────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`
  ╔══════════════════════════════════════╗
  ║     Nexus Dashboard API Server       ║
  ║     Running on http://localhost:${PORT}  ║
  ╚══════════════════════════════════════╝
  `);
});

export default app;
