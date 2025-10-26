// frontend/middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Daftar route yang diproteksi
const protectedRoutes = [
  '/dashboard',
  '/admin',
  '/juri',
  '/dewan',
];

// Daftar route publik (hanya untuk yang belum login)
const publicRoutes = ['/login'];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Ambil token dari cookie
  const token = request.cookies.get('token')?.value;

  // 1. Jika user ada token dan mencoba akses halaman login
  if (token && publicRoutes.includes(pathname)) {
    // Redirect ke dashboard
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // 2. Jika user tidak ada token dan mencoba akses halaman terproteksi
  if (!token && protectedRoutes.some(path => pathname.startsWith(path))) {
    // Redirect ke halaman login
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // 3. Jika tidak ada kondisi di atas, lanjutkan request
  return NextResponse.next();
}

// Konfigurasi "matcher" agar middleware hanya berjalan di route tertentu
export const config = {
  matcher: [
    /*
     * Cocokkan semua path kecuali:
     * - /api (rute API)
     * - /_next/static (file statis Next.js)
     * - /_next/image (optimasi gambar Next.js)
     * - /favicon.ico (file favicon)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};