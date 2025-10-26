'use client';

import { useAuth } from '@/context/AuthProvider';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, logout, isLoading } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.push('/login'); // Arahkan ke login setelah logout
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Loading...
      </div>
    );
  }

  // Middleware sudah melindungi ini, tapi kita cek role lagi untuk UI
  if (user?.role !== 'ADMIN') {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center">
        <h1 className="text-3xl font-bold text-red-500">Akses Ditolak</h1>
        <p>Anda harus login sebagai ADMIN untuk mengakses halaman ini.</p>
        <Link href="/" className="mt-4 text-blue-500">Kembali ke Home</Link>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen">
      {/* Sidebar Sederhana */}
      <aside className="w-64 bg-gray-800 text-white p-4">
        <h2 className="text-2xl font-bold mb-6">Admin Panel</h2>
        <nav>
          <ul>
            <li className="mb-2">
              <Link href="/dashboard" className="hover:text-blue-300">
                Dashboard
              </Link>
            </li>
            {/* Tambahkan link lain di sini */}
          </ul>
        </nav>
        <div className="absolute bottom-4">
          <p className="text-sm">Login sebagai: {user?.username}</p>
          <button
            onClick={handleLogout}
            className="mt-2 w-full bg-red-500 hover:bg-red-600 text-white py-1 px-3 rounded"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Konten Utama */}
      <main className="flex-1 p-8 bg-gray-100">
        {children}
      </main>
    </div>
  );
}