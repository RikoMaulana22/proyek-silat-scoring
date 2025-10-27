// src/api/controllers/competition.controller.ts
import type { Request, Response } from 'express';
import prisma from '../../utils/db.js';

// POST /api/competitions
export const createCompetition = async (req: Request, res: Response) => {
  try {
    const { name, dateStart, dateEnd, location } = req.body;
    const competition = await prisma.competition.create({
      data: {
        name,
        dateStart: new Date(dateStart),
        dateEnd: new Date(dateEnd),
        location,
      },
    });
    res.status(201).json(competition);
  } catch (error) {
    res.status(500).json({ message: 'Gagal membuat kompetisi', error });
  }
};

// GET /api/competitions
export const getAllCompetitions = async (req: Request, res: Response) => {
  try {
    const competitions = await prisma.competition.findMany({
      orderBy: { dateStart: 'desc' },
      // --- PASTIKAN BAGIAN INI ADA ---
      include: {
        categories: { // Ambil semua kategori di kompetisi ini
          select: { // Hanya ambil field yang dibutuhkan
            id: true,
            name: true,
            type: true, // Ini akan berisi TANDING, TUNGGAL, dll.
          },
          orderBy: { name: 'asc' }
        }
      }
      // -----------------------------
    });
    res.status(200).json(competitions);
  } catch (error) {
    res.status(500).json({ message: 'Gagal mengambil kompetisi', error });
  }
};

// GET /api/competitions/:id
export const getCompetitionById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ message: 'ID kompetisi diperlukan' });
    }
    const competition = await prisma.competition.findUnique({
      where: { id },
      include: {
        categories: { // Ambil semua kategori di kompetisi ini
          include: {
            athletes: true, // Ambil semua atlet di setiap kategori
            matches: {      // Ambil semua match di setiap kategori
              include: {
                athleteBlue: true,
                athleteRed: true,
              },
            },
          },
        },
      },
    });

    if (!competition) {
      return res.status(404).json({ message: 'Kompetisi tidak ditemukan' });
    }
    res.status(200).json(competition);
  } catch (error) {
    res.status(500).json({ message: 'Gagal mengambil detail kompetisi', error });
  }
};

