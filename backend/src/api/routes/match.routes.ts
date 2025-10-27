// src/api/routes/match.routes.ts
import { Router } from 'express';
import { createMatch, getAssignedMatches } from '../controllers/match.controller.js';
import { protect, checkRole } from '../middlewares/auth.middleware.js';

const router = Router();

// Hanya Admin yang bisa membuat/mengatur jadwal pertandingan
router.post(
  '/',
  protect,
  checkRole(['ADMIN']),
  createMatch
);

router.get(
  '/assigned',
  protect, // Pastikan login
  checkRole(['JURI', 'DEWAN']), // Hanya Juri atau Dewan
  getAssignedMatches
);

export default router;