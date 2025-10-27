// frontend/src/app/(dewan)/dewan-dashboard/page.tsx
'use client';

import { useState, useEffect } from 'react';
import api from '@/lib/api';
import Link from 'next/link';
import { useAuth } from '@/context/AuthProvider'; // Untuk logout

// Tipe data match (sesuaikan dengan include di backend)
interface AssignedMatch {
  id: string;
  gelanggang: number;
  matchNumber: number;
  status: string;
  category: { name: string; type: string };
  athleteBlue: { name: string; kontingen: string } | null;
  athleteRed: { name: string; kontingen: string } | null;
}

export default function DewanDashboardPage() {
  const [matches, setMatches] = useState<AssignedMatch[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const { user, logout } = useAuth(); // Ambil user dan fungsi logout

  useEffect(() => {
    const fetchMatches = async () => {
      setIsLoading(true);
      setError('');
      try {
        const { data } = await api.get('/api/matches/assigned');
        setMatches(data);
      } catch (err) {
        console.error('Gagal fetch tugas pertandingan:', err);
        setError('Gagal memuat daftar tugas pertandingan.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchMatches();
  }, []);

   const handleLogout = async () => {
     await logout();
     // Redirect ke halaman login dewan
     window.location.href = '/login/dewan'; // Full redirect to clear state
   };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <header className="flex justify-between items-center mb-6 pb-4 border-b">
         <h1 className="text-3xl font-bold text-gray-800">Dashboard Dewan</h1>
         <div>
            <span className="text-sm text-gray-600 mr-4">Login sebagai: {user?.username}</span>
            <button
               onClick={handleLogout}
               className="bg-red-500 hover:bg-red-600 text-white text-sm font-semibold py-1 px-3 rounded"
            >
               Logout
            </button>
         </div>
      </header>

      <h2 className="text-xl font-semibold text-gray-700 mb-4">Tugas Pertandingan Anda</h2>

      {isLoading && <p className="text-gray-500">Memuat pertandingan...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {!isLoading && !error && (
        <div className="space-y-4">
          {matches.length === 0 && (
            <p className="text-gray-600 bg-white p-4 rounded shadow">Tidak ada pertandingan yang ditugaskan untuk Anda saat ini.</p>
          )}
          {matches.map((match) => (
            <div key={match.id} className="bg-white p-4 rounded shadow border flex justify-between items-center">
              <div>
                <span className={`px-2 py-0.5 inline-flex text-xs leading-5 font-semibold rounded-full mr-2 ${
                    match.status === 'FINISHED' ? 'bg-green-100 text-green-800' :
                    match.status === 'ONGOING' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                  Gel. {match.gelanggang} - Partai {match.matchNumber} ({match.status})
                </span>
                <h3 className="text-lg font-medium text-gray-900">{match.category.name}</h3>
                <p className="text-sm text-gray-600">
                  <span className="text-blue-600">{match.athleteBlue?.name || '?'} ({match.athleteBlue?.kontingen || '?'})</span>
                  {match.category.type === 'TANDING' && (
                    <> vs <span className="text-red-600">{match.athleteRed?.name || '?'} ({match.athleteRed?.kontingen || '?'})</span></>
                  )}
                </p>
              </div>
              <Link
                href={`/dewan/${match.id}`} // Link ke panel kontrol dewan untuk match ini
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded text-sm transition"
              >
                Buka Panel Kontrol
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}