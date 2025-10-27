// src/server.ts
import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import cookieParser from 'cookie-parser';

import { initSocketServer } from './socket/index.js';
import landingRoutes from './api/routes/landing.routes.js';

// --- PERBAIKAN: UNCOMMENT SEMUA IMPORT ROUTES ---
import authRoutes from './api/routes/auth.routes.js';
import competitionRoutes from './api/routes/competition.routes.js';
import categoryRoutes from './api/routes/category.routes.js';
import athleteRoutes from './api/routes/athlete.routes.js';
import matchRoutes from './api/routes/match.routes.js';
import tgrRoutes from './api/routes/tgr.routes.js';
import publicRoutes from './api/routes/public.routes.js';
// ---------------------------------------------

const app = express();
const httpServer = createServer(app);

app.use(cors({ origin: 'http://localhost:3000', credentials: true }));
app.use(express.json());
app.use(cookieParser());

const io: Server = initSocketServer(httpServer);
app.use((req, res, next) => {
  req.app.set('io', io);
  next();
});

// API Route dasar
app.get('/api/test', (req, res) => {
  res.json({ message: 'Backend is running!' });
});

// --- PERBAIKAN: UNCOMMENT SEMUA PENGGUNAAN ROUTES ---
app.use('/api/auth', authRoutes);
app.use('/api/competitions', competitionRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/athletes', athleteRoutes);
app.use('/api/matches', matchRoutes);
app.use('/api/score/tgr', tgrRoutes);
app.use('/api/landing', landingRoutes); // Route landing tetap aktif
app.use('/api/public', publicRoutes);
// -----------------------------------------------

const PORT = process.env.PORT || 8080;
httpServer.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});