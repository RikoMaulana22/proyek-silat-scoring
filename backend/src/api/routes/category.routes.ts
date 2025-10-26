// src/api/routes/category.routes.ts
import { Router } from 'express';
import { createCategory } from '../controllers/category.controller.js';
import { protect, checkRole } from '../middlewares/auth.middleware.js';

const router = Router();

// Hanya Admin yang bisa membuat kategori baru
router.post(
  '/',
  protect,
  checkRole(['ADMIN']),
  createCategory
);

export default router;