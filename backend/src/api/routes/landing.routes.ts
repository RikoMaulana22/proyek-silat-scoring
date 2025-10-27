// src/api/routes/landing.routes.ts
import { Router } from 'express';
import { getLandingContent, createInquiry } from '../controllers/landing.controller.js';

const router = Router();

router.get('/content', getLandingContent);
router.post('/inquiries', createInquiry); // Endpoint untuk form kontak

export default router;