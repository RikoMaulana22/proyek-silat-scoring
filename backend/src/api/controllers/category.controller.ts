// src/api/controllers/category.controller.ts
import type { Request, Response } from 'express';
import prisma from '../../utils/db.js';

// POST /api/categories
export const createCategory = async (req: Request, res: Response) => {
  try {
    const { name, type, competitionId } = req.body;
    const category = await prisma.category.create({
      data: {
        name,
        type,
        competitionId,
      },
    });
    res.status(201).json(category);
  } catch (error) {
    res.status(500).json({ message: 'Gagal membuat kategori', error });
  }
};