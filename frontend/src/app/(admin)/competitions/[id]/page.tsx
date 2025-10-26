// frontend/app/(admin)/competitions/[id]/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import api from '@/lib/api';

// Tipe data yang lebih kompleks (sesuai include di backend)
interface Athlete { id: string; name: string; kontingen: string; }
interface Match { id: string; }
interface Category {
  id: string;
  name: string;
  type: string;
  athletes: Athlete[];
  matches: Match[];
}
interface CompetitionDetails {
  id: string;
  name: string;
  categories: Category[];
}

export default function CompetitionDetailPage() {
  const params = useParams();
  const { id } = params;
  const [competition, setCompetition] = useState<CompetitionDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      if (!id) return;
      setIsLoading(true);
      try {
        const { data } = await api.get(`/api/competitions/${id}`);
        setCompetition(data);
      } catch (error) {
        console.error('Gagal fetch detail', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchDetails();
  }, [id]);

  if (isLoading) return <div className="text-black">Loading detail kompetisi...</div>;
  if (!competition) return <div className="text-red-500">Kompetisi tidak ditemukan.</div>;

  return (
    <div className="text-gray-900">
      <h1 className="text-3xl font-bold mb-4">{competition.name}</h1>
      
      {/* TODO: Form untuk menambah Kategori baru (POST /api/categories) */}
      <div className="my-6 p-4 bg-white rounded shadow-md">
        <h2 className="text-xl font-bold mb-2">Tambah Kategori Baru</h2>
        {/* ... Form (name, type, competitionId) ... */}
      </div>

      {/* Daftar Kategori */}
      <h2 className="text-2xl font-bold mb-4">Daftar Kategori</h2>
      <div className="space-y-4">
        {competition.categories.map((category) => (
          <div key={category.id} className="p-4 bg-white rounded shadow-md">
            <h3 className="text-lg font-semibold">{category.name} ({category.type})</h3>
            
            {/* TODO: Form untuk menambah Atlet (POST /api/athletes) */}
            <div className="my-4 p-2 bg-gray-50 rounded">
              <h4 className="font-bold">Daftarkan Atlet</h4>
               {/* ... Form (name, kontingen, gender, categoryId) ... */}
            </div>

            {/* Daftar Atlet di Kategori ini */}
            <h4 className="font-semibold mt-2">Atlet Terdaftar:</h4>
            <ul className="list-disc pl-5">
              {category.athletes.map((athlete) => (
                <li key={athlete.id}>{athlete.name} ({athlete.kontingen})</li>
              ))}
              {category.athletes.length === 0 && <li>Belum ada atlet.</li>}
            </ul>

             {/* TODO: Form untuk membuat Match (POST /api/matches) */}
             <div className="my-4 p-2 bg-gray-50 rounded">
              <h4 className="font-bold">Buat Pertandingan (Bagan)</h4>
               {/* ... Form (dropdown atlet biru, dropdown atlet merah, gelanggang, no. urut) ... */}
            </div>
          </div>
        ))}
        {competition.categories.length === 0 && <p>Belum ada kategori.</p>}
      </div>
    </div>
  );
}