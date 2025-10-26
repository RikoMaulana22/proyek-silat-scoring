// src/api/middlewares/auth.middleware.ts
import type { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../../utils/jwt.js';
import prisma from '../../utils/db.js';
import { UserRole } from '@prisma/client';

// Middleware untuk melindungi route
export const protect = async (req: Request, res: Response, next: NextFunction) => {
  let token;

  // Kita ambil token dari cookie
  if (req.cookies && req.cookies.token) {
    token = req.cookies.token;
  }
  
  // (Alternatif: ambil dari header Bearer, jika Anda butuh untuk mobile app)
  // else if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
  //   token = req.headers.authorization.split(' ')[1];
  // }

  if (!token) {
    return res.status(401).json({ message: 'Not authorized, no token' });
  }

  try {
    const decoded = verifyToken(token);
    if (!decoded || typeof decoded.id !== 'string') {
      return res.status(401).json({ message: 'Not authorized, token failed' });
    }

    // Cari user di DB berdasarkan ID dari token
    const user = await prisma.user.findUnique({
      where: { id: decoded.id },
      select: { id: true, username: true, role: true }, // Hanya ambil data yg aman
    });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Lampirkan data user ke object Request
    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Not authorized, token failed' });
  }
};

// Middleware untuk mengecek peran (role)
// Ini adalah "Higher-Order Function"
export const checkRole = (roles: UserRole[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Forbidden: Access denied' });
    }
    next();
  };
};