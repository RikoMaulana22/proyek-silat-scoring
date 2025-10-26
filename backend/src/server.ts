// src/server.ts
import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import cookieParser from 'cookie-parser';

// Import routes
import authRoutes from './api/routes/auth.routes.js';
import competitionRoutes from './api/routes/competition.routes.js';
import categoryRoutes from './api/routes/category.routes.js';
import athleteRoutes from './api/routes/athlete.routes.js';
import matchRoutes from './api/routes/match.routes.js';
import { initSocketServer } from './socket/index.js';
import tgrRoutes from './api/routes/tgr.routes.js';

const app = express();
const httpServer = createServer(app);

// --- PERBAIKAN 1: PANGGIL MIDDLEWARE GLOBAL TERLEBIH DAHULU ---
// Middleware ini harus dijalankan sebelum routes
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());

// --- PERBAIKAN 2: INISIALISASI SOCKET HANYA SEKALI ---
// Panggil initSocketServer HANYA SATU KALI dan simpan instance 'io'
const io: Server = initSocketServer(httpServer);

// Middleware untuk melampirkan 'io' ke request
// Ini harus ada SEBELUM 'app.use' untuk routes
app.use((req, res, next) => {
  req.app.set('io', io);
  next();
});

// --- API Routes ---
app.get('/api/test', (req, res) => {
  res.json({ message: 'Backend is running!' });
});

// GUNAKAN ROUTES (Setelah semua middleware)
app.use('/api/auth', authRoutes);
app.use('/api/competitions', competitionRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/athletes', athleteRoutes);
app.use('/api/matches', matchRoutes);
app.use('/api/score/tgr', tgrRoutes);

// --- PERBAIKAN 3: TAMBAHKAN KEMBALI SERVER LISTENER ---
// Anda menghapus ini, server tidak akan berjalan tanpanya
const PORT = process.env.PORT || 8080;
httpServer.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});