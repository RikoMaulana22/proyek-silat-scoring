// src/api/routes/auth.routes.ts
import { Router } from 'express';
import { register, login, logout, getMe, getAllUsers } from '../controllers/auth.controller.js';
import { protect, checkRole } from '../middlewares/auth.middleware.js';
const router = Router();

router.post(
  '/register',
  protect, // Pastikan user login
  checkRole(['ADMIN']), // Pastikan user adalah ADMIN
  register
);
router.post('/login', login);
router.post('/logout', logout);

router.get('/me', protect, getMe);

router.get(
  '/users', // Atau bisa juga '/api/users' jika strukturnya berbeda
  protect,
  checkRole(['ADMIN']),
  getAllUsers
);

// router.get('/me', protect, getMe); // Kita akan aktifkan ini di step 3.2

export default router;