// src/api/controllers/athlete.controller.ts
import type { Request, Response } from 'express';
import prisma from '../../utils/db.js';

// POST /api/athletes
export const createAthlete = async (req: Request, res: Response) => {
  try {
    const { name, kontingen, gender, categoryId } = req.body;
    const athlete = await prisma.athlete.create({
      data: {
        name,
        kontingen,
        gender,
        categoryId,
      },
    });
    res.status(201).json(athlete);
  } catch (error) {
    res.status(500).json({ message: 'Gagal mendaftarkan atlet', error });
  }
};