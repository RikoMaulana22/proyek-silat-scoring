// src/api/controllers/auth.controller.ts
import type { Request, Response } from 'express';
import prisma from '../../utils/db.js';
import bcrypt from 'bcryptjs';
import { generateToken } from '../../utils/jwt.js';
import  { UserRole } from '@prisma/client';

export const register = async (req: Request, res: Response) => {
  try {
    const { username, password, role } = req.body;

    // Pastikan role valid
    if (!Object.values(UserRole).includes(role)) {
      return res.status(400).json({ message: 'Role tidak valid' });
    }

    const existingUser = await prisma.user.findUnique({ where: { username } });
    if (existingUser) {
      return res.status(400).json({ message: 'Username sudah digunakan' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        username,
        password: hashedPassword,
        role: role as UserRole, // cth: 'ADMIN' atau 'JURI'
      },
    });

    res.status(201).json({ message: 'User berhasil dibuat', userId: user.id });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;

    const user = await prisma.user.findUnique({ where: { username } });
    if (!user) {
      return res.status(404).json({ message: 'Username tidak ditemukan' });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Password salah' });
    }

    // Buat token
    const tokenPayload = { id: user.id, username: user.username, role: user.role };
    const token = generateToken(tokenPayload);

    // Kirim token sebagai HttpOnly Cookie
    res.cookie('token', token, {
      httpOnly: true, // Tidak bisa diakses JS di client
      secure: process.env.NODE_ENV === 'production', // Hanya HTTPS di produksi
      sameSite: 'strict', // Proteksi CSRF
      maxAge: 24 * 60 * 60 * 1000, // 1 hari
    });

    // Kirim data user (tanpa password)
    res.status(200).json({
      id: user.id,
      username: user.username,
      role: user.role,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const logout = (req: Request, res: Response) => {
  // Hapus cookie dengan mengatur maxAge ke 0
  res.cookie('token', '', {
    httpOnly: true,
    expires: new Date(0),
  });
  res.status(200).json({ message: 'Logout berhasil' });
};

// Endpoint untuk mengecek siapa user yang sedang login (berdasarkan cookie)
export const getMe = async (req: Request, res: Response) => {
  // Data user akan dilampirkan oleh middleware 'protect'
  // @ts-ignore (kita akan atasi ini di step 3.2)
  if (!req.user) {
    return res.status(401).json({ message: 'Not authorized' });
  }
  
  // @ts-ignore
  res.status(200).json(req.user);
};

export const getAllUsers = async (req: Request, res: Response) => {
  try {
    const users = await prisma.user.findMany({
      select: { // Pilih field yang ingin ditampilkan (jangan sertakan password)
        id: true,
        username: true,
        role: true,
      },
      orderBy: {
        username: 'asc', // Urutkan berdasarkan username
      },
    });
    res.status(200).json(users);
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ message: 'Gagal mengambil daftar user', error });
  }
};