// backend/src/api/routes/public.routes.ts
import { Router } from 'express';
import { registerAthletePublic } from '../controllers/public.controller.js';

const router = Router();

// Endpoint publik untuk pendaftaran atlet
router.post('/register-athlete', registerAthletePublic);

export default router;