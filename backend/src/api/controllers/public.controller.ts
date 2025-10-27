// backend/src/api/controllers/public.controller.ts
import type { Request, Response } from 'express';
import prisma from '../../utils/db.js';
import { MatchType } from '@prisma/client'; // Import enum jika perlu validasi

// POST /api/public/register-athlete
export const registerAthletePublic = async (req: Request, res: Response) => {
  try {
    const { name, kontingen, gender, categoryId } = req.body;

    // Validasi Input Dasar
    if (!name || !kontingen || !gender || !categoryId) {
      return res.status(400).json({ message: 'Semua field wajib diisi: nama, kontingen, gender, categoryId.' });
    }

    // Optional: Validasi apakah categoryId ada
    const categoryExists = await prisma.category.findUnique({
      where: { id: categoryId },
    });
    if (!categoryExists) {
      return res.status(404).json({ message: 'Kategori pertandingan tidak ditemukan.' });
    }

    // Optional: Validasi tambahan (misal gender sesuai kategori, dll.)

    const athlete = await prisma.athlete.create({
      data: {
        name,
        kontingen,
        gender,
        categoryId,
      },
    });
    // Beri respons sukses
    res.status(201).json({ message: `Atlet "${athlete.name}" berhasil didaftarkan ke kategori "${categoryExists.name}".` });

  } catch (error: any) {
    console.error("Error public athlete registration:", error);
    // Tangani kemungkinan error duplikat atau lainnya
    if (error.code === 'P2002') { // Contoh: Error unique constraint Prisma
         return res.status(400).json({ message: 'Gagal mendaftar, mungkin data sudah ada.', code: error.code });
    }
    res.status(500).json({ message: 'Terjadi kesalahan saat pendaftaran.', error: error.message });
  }
};