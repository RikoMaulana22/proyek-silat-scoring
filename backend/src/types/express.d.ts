// src/types/express.d.ts
import { UserRole } from '@prisma/client';

// Deklarasikan ulang module 'express-serve-static-core'
declare module 'express-serve-static-core' {
  interface Request {
    user?: {
      id: string;
      username: string;
      role: UserRole;
    };
  }
}