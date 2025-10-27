// frontend/src/app/(admin)/layout.tsx
'use client';

import { useAuth } from '@/context/AuthProvider';
import Link from 'next/link';
// Import usePathname to detect the active route
import { useRouter, usePathname } from 'next/navigation';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, logout, isLoading } = useAuth();
  const router = useRouter();
  const pathname = usePathname(); // Get current path

  const handleLogout = async () => {
    await logout();
    router.push('/login');
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100 text-gray-700">
        Loading...
      </div>
    );
  }

  // Middleware should handle this, but keep UI check
  if (user?.role !== 'ADMIN') {
     return (
       <div className="flex min-h-screen flex-col items-center justify-center">
         <h1 className="text-3xl font-bold text-red-500">Akses Ditolak</h1>
         <p>Anda harus login sebagai ADMIN untuk mengakses halaman ini.</p>
         <Link href="/" className="mt-4 text-blue-500">Kembali ke Home</Link>
       </div>
     );
  }

  // Helper function for active link styling
  const getLinkClass = (href: string, exact: boolean = false) => {
    // Check if the current pathname matches exactly or starts with the link's href
    const isActive = exact ? pathname === href : pathname.startsWith(href);
    // Special case for dashboard to only be active on exact match
    if (href === '/dashboard' && pathname !== '/dashboard') {
        return `
          block py-2 px-4 rounded-md transition duration-150 ease-in-out
          text-gray-300 hover:bg-gray-700 hover:text-white
        `;
    }
    return `
      block py-2 px-4 rounded-md transition duration-150 ease-in-out
      ${isActive
        ? 'bg-blue-600 text-white font-semibold shadow-inner' // Active style
        : 'text-gray-300 hover:bg-gray-700 hover:text-white' // Normal style
      }
    `;
  };


  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* --- Sidebar Modern --- */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col p-4 shadow-lg"> {/* Darker bg, shadow */}
        {/* Top Section (Logo/Title and Nav) */}
        <div className="flex-grow"> {/* Takes available space */}
          <div className="mb-8 text-center"> {/* Centered Title */}
            <Link href="/dashboard" className="text-2xl font-bold text-white hover:text-blue-300">
              Admin Panel
            </Link>
          </div>
          <nav>
            <ul className="space-y-2"> {/* Add space between links */}
              <li>
                {/* Make dashboard link exact match */}
                <Link href="/dashboard" className={getLinkClass('/dashboard', true)}>
                   Dashboard
                </Link>
              </li>
              {/* --- TAMBAHKAN TOMBOL INI --- */}
              <li>
                 {/* Link to dashboard where competitions are managed */}
                <Link href="/dashboard" className={getLinkClass('/competitions')}>
                   Kompetisi & Jadwal
                </Link>
              </li>
              {/* --------------------------- */}
              <li>
                <Link href="/users" className={getLinkClass('/users')}>
                   User Management
                </Link>
              </li>
              <li>
                <Link href="/results" className={getLinkClass('/results')}>
                   Hasil Pertandingan
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        {/* Bottom Section (User Info and Logout) */}
        <div className="mt-auto pt-4 border-t border-gray-700"> {/* Separator */}
          {/* ... (kode user info dan logout tetap sama) ... */}
           <div className="text-sm text-gray-400 mb-2">
             Login sebagai: <span className="font-medium text-gray-200">{user?.username}</span>
           </div>
           <button
             onClick={handleLogout}
             className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded transition duration-150 ease-in-out"
           >
             Logout
           </button>
        </div>
      </aside>
      {/* --- End Sidebar --- */}


      {/* Konten Utama */}
      <main className="flex-1 p-6 md:p-8 lg:p-10 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}