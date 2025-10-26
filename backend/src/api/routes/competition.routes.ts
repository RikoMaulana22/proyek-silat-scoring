// src/api/routes/competition.routes.ts
import { Router } from 'express';
import {
  createCompetition,
  getAllCompetitions,
  getCompetitionById,
} from '../controllers/competition.controller.js';
import { protect } from '../middlewares/auth.middleware.js';
import { checkRole } from '../middlewares/auth.middleware.js';

const router = Router();

// Admin bisa membuat kompetisi
router.post(
  '/',
  protect,
  checkRole(['ADMIN']),
  createCompetition
);

// Semua user yang terautentikasi bisa melihat daftar kompetisi
router.get('/', protect, getAllCompetitions);

// Semua user yang terautentikasi bisa melihat detail kompetisi
router.get('/:id', protect, getCompetitionById);

export default router;