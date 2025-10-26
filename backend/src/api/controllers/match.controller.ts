// src/api/controllers/match.controller.ts
import type { Request, Response } from 'express';
import prisma from '../../utils/db.js';

// POST /api/matches
export const createMatch = async (req: Request, res: Response) => {
  try {
    const {
      categoryId,
      gelanggang,
      matchNumber,
      athleteBlueId,
      athleteRedId,
    } = req.body;

    const match = await prisma.match.create({
      data: {
        categoryId,
        gelanggang,
        matchNumber,
        athleteBlueId,
        athleteRedId,
      },
    });
    res.status(201).json(match);
  } catch (error) {
    res.status(500).json({ message: 'Gagal membuat pertandingan', error });
  }
};