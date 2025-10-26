'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import Link from 'next/link';
import CompetitionForm from '@/components/forms/CompetitionForm';

// Definisikan tipe data
interface Competition {
  id: string;
  name: string;
  location: string;
  dateStart: string;
  dateEnd: string;
}

export default function DashboardPage() {
  const [competitions, setCompetitions] = useState<Competition[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  // Fungsi untuk fetch data
  const fetchCompetitions = async () => {
    setIsLoading(true);
    try {
      const { data } = await api.get('/api/competitions');
      setCompetitions(data);
    } catch (err) {
      setError('Gagal memuat data kompetisi.');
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
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Daftar Kompetisi</h2>
        {isLoading && <p className="text-gray-700">Memuat data...</p>}
        {error && <p className="text-red-500">{error}</p>}
        
        <div className="space-y-4">
          {competitions.length === 0 && !isLoading && (
            <p className="text-gray-700">Belum ada kompetisi. Silakan buat di atas.</p>
          )}
          {competitions.map((comp) => (
            <div
              key={comp.id}
              className="border border-gray-200 p-4 rounded-lg flex justify-between items-center"
            >
              <div>
                <h3 className="text-xl font-semibold text-gray-900">{comp.name}</h3>
                <p className="text-gray-600">{comp.location}</p>
                <p className="text-sm text-gray-500">
                  {new Date(comp.dateStart).toLocaleDateString()} - {new Date(comp.dateEnd).toLocaleDateString()}
                </p>
              </div>
              <Link
                href={`/competitions/${comp.id}`}
                className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded"
              >
                Kelola
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}