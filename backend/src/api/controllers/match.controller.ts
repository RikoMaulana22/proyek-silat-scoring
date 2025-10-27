// src/api/controllers/match.controller.ts
import type { Request, Response } from 'express';
import prisma from '../../utils/db.js';
import { UserRole, MatchStatus } from '@prisma/client';

type AssignedMatchType = {
  id: string;
  gelanggang: number;
  matchNumber: number;
  status: MatchStatus; // Gunakan enum jika memungkinkan
  category: { name: string; type: string }; // Sesuaikan dengan select
  athleteBlue: { name: string; kontingen: string } | null; // Sesuaikan dengan select
  athleteRed: { name: string; kontingen: string } | null; // Sesuaikan dengan select
  juriOnMatch: { juriNumber: number }[]; // Sesuaikan dengan select
};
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

export const getAssignedMatches = async (req: Request, res: Response) => {
  // @ts-ignore
  const userId = req.user?.id;
  // @ts-ignore
  const userRole = req.user?.role as UserRole; // Pastikan tipenya UserRole

  if (!userId) {
    return res.status(401).json({ message: 'User tidak terautentikasi.' });
  }

  try {
    // --- BERIKAN TIPE EKSPLISIT DI SINI ---
    let assignedMatches: AssignedMatchType[] = [];
    // ------------------------------------

    if (userRole === 'JURI' || userRole === 'DEWAN') {
      assignedMatches = await prisma.match.findMany({ // Hasil query akan cocok dengan AssignedMatchType
        where: {
          juriOnMatch: {
            some: {
              userId: userId,
            },
          },
          // status: { in: ['PENDING', 'ONGOING'] } // Opsional filter status
        },
        include: {
          category: { select: { name: true, type: true } },
          athleteBlue: { select: { name: true, kontingen: true } },
          athleteRed: { select: { name: true, kontingen: true } },
          juriOnMatch: {
            where: { userId: userId },
            select: { juriNumber: true }
          }
        },
        orderBy: [
            { gelanggang: 'asc'},
            { matchNumber: 'asc'}
        ]
      });
    }
    // Jika bukan JURI/DEWAN, assignedMatches tetap array kosong [] (sudah sesuai tipe)

    res.status(200).json(assignedMatches);

  } catch (error) {
    console.error('Error fetching assigned matches:', error);
    res.status(500).json({ message: 'Gagal mengambil daftar tugas pertandingan.', error });
  }
};