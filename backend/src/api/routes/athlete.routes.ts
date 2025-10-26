// src/api/routes/athlete.routes.ts
import { Router } from 'express';
import { createAthlete } from '../controllers/athlete.controller.js';
import { protect, checkRole } from '../middlewares/auth.middleware.js';

const router = Router();

// Hanya Admin yang bisa mendaftarkan atlet
router.post(
  '/',
  protect,
  checkRole(['ADMIN']),
  createAthlete
);

export default router;