// frontend/app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/context/AuthProvider'; // <-- IMPORT
import { SocketProvider } from '@/context/SocketProvider';
const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Sistem Penilaian Silat',
  description: 'Sistem Penilaian Pencak Silat',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider> {/* <-- BUNGKUS DI SINI */}
         <SocketProvider> {/* <-- BUNGKUS DI SINI */}
            {children}
          </SocketProvider>
        </AuthProvider> {/* <-- TUTUP DI SINI */}
      </body>
    </html>
  );
}