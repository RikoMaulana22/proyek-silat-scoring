// src/api/routes/tgr.routes.ts
import { Router } from 'express';
import { submitTgrScore } from '../controllers/tgr.controller.js';
import { protect, checkRole } from '../middlewares/auth.middleware.js';

const router = Router();

// Juri (dan hanya Juri) bisa submit skor TGR
router.post(
  '/:matchId',
  protect,
  checkRole(['JURI']),
  submitTgrScore
);

export default router;