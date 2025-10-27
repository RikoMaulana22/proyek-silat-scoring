// frontend/src/app/(admin)/dashboard/page.tsx
'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import Link from 'next/link'; // <-- Pastikan Link sudah di-import
import CompetitionForm from '@/components/forms/CompetitionForm';
// Hapus import UserForm jika sudah tidak digunakan di sini
// import UserForm from '@/components/forms/UserForm';

// Definisikan tipe data
interface Competition {
  id: string;
  name: string;
  location: string | null; // <-- Tambahkan nullability jika bisa kosong
  dateStart: string;
  dateEnd: string;
}

export default function DashboardPage() {
  const [competitions, setCompetitions] = useState<Competition[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  // Fungsi untuk fetch data kompetisi
  const fetchCompetitions = async () => {
    setIsLoading(true);
    setError('');
    try {
      const { data } = await api.get('/api/competitions'); // Panggil endpoint backend
      setCompetitions(data);
    } catch (err) {
      setError('Gagal memuat data kompetisi.');
      console.error(err); // Log error asli untuk debugging
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch data saat komponen dimuat
  useEffect(() => {
    fetchCompetitions();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-gray-900">Dashboard Admin</h1>

      {/* Form untuk membuat kompetisi baru */}
      <CompetitionForm onCompetitionCreated={fetchCompetitions} />

      {/* Daftar Kompetisi */}
      <hr className="my-8 border-gray-300" />
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Daftar Kompetisi</h2>
        {isLoading && <p className="text-gray-700">Memuat data...</p>}
        {error && <p className="text-red-500">{error}</p>}

        <div className="space-y-4">
          {/* Tampilkan pesan jika tidak ada kompetisi */}
          {competitions.length === 0 && !isLoading && !error && (
            <p className="text-gray-700">Belum ada kompetisi. Silakan buat di atas.</p>
          )}

          {/* --- BAGIAN DAFTAR KOMPETISI DENGAN TOMBOL KELOLA --- */}
          {competitions.map((comp) => (
            <div
              key={comp.id}
              className="border border-gray-200 p-4 rounded-lg flex justify-between items-center hover:bg-gray-50 transition duration-150" // Tambah hover effect
            >
              {/* Info Kompetisi */}
              <div>
                <h3 className="text-xl font-semibold text-gray-900">{comp.name}</h3>
                <p className="text-gray-600">{comp.location || 'Lokasi Belum Ditentukan'}</p> {/* Handle jika lokasi null */}
                <p className="text-sm text-gray-500">
                  {/* Format tanggal agar lebih mudah dibaca */}
                  {new Date(comp.dateStart).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })} -
                  {' '}
                  {new Date(comp.dateEnd).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
              </div>

              {/* Tombol Kelola */}
              <Link
                href={`/competitions/${comp.id}`} // Arahkan ke halaman detail sesuai ID
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded text-sm transition duration-150 ease-in-out" // Style tombol
              >
                Kelola
              </Link>
            </div>
          ))}
          {/* --- AKHIR BAGIAN DAFTAR KOMPETISI --- */}

        </div>
      </div>
    </div>
  );
}