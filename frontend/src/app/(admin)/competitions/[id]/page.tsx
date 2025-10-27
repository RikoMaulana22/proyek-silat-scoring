// frontend/src/app/(admin)/competitions/[id]/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import api from '@/lib/api';
import CategoryForm from '@/components/forms/CategoryForm'; // <-- Import CategoryForm
import AthleteForm from '@/components/forms/AthleteForm';
import MatchForm from '@/components/forms/MatchForm';
import Link from 'next/link';

// --- Tipe Data (pastikan sesuai dengan data dari backend) ---
interface Athlete { id: string; name: string; kontingen: string; gender: string; } // Tambah gender
interface Match {
  id: string;
  gelanggang: number;
  matchNumber: number;
  athleteBlue: Athlete | null;
  athleteRed: Athlete | null;
  status: string; // Tambah status
}
interface Category {
  id: string;
  name: string;
  type: string; // TANDING, TUNGGAL, etc.
  athletes: Athlete[];
  matches: Match[];
}
interface CompetitionDetails {
  id: string;
  name: string;
  dateStart: string; // Tambahkan tanggal
  dateEnd: string;   // Tambahkan tanggal
  location: string | null; // Tambahkan lokasi
  categories: Category[];
}
// -----------------------------------------------------------

export default function CompetitionDetailPage() {
  const params = useParams();
  const { id } = params; // ID Kompetisi dari URL
  const [competition, setCompetition] = useState<CompetitionDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  // Fungsi untuk fetch/refresh detail kompetisi
  const fetchDetails = async () => {
    if (!id) return;
    // Tidak set isLoading true di sini agar refresh lebih mulus
    setError('');
    try {
      const { data } = await api.get(`/api/competitions/${id}`);
      setCompetition(data);
    } catch (error) {
      console.error('Gagal fetch detail', error);
      setError('Gagal memuat detail kompetisi.');
    } finally {
       if (isLoading) setIsLoading(false); // Hanya set false di load awal
    }
  };

  useEffect(() => {
    fetchDetails(); // Fetch saat komponen pertama kali dimuat
  }, [id]);

  const handleGenerateBracket = async (categoryId: string) => {
      alert(`Fitur Generate Bracket Otomatis untuk kategori ${categoryId} belum diimplementasikan di backend.`);
      // Nanti: panggil API backend, lalu panggil fetchDetails()
  };

  if (isLoading) return <div className="text-gray-700 text-center mt-10 p-4">Loading detail kompetisi...</div>;
  if (error) return <div className="text-red-600 bg-red-100 p-4 rounded text-center mt-10">{error}</div>;
  if (!competition) return <div className="text-gray-500 text-center mt-10 p-4">Kompetisi tidak ditemukan.</div>;

  return (
    <div className="text-gray-900">
      {/* --- Header Informasi Kompetisi --- */}
      <div className="mb-6 pb-4 border-b border-gray-300">
        <h1 className="text-3xl font-bold">{competition.name}</h1>
        <p className="text-sm text-gray-600 mt-1">
          {competition.location || 'Lokasi Belum Ditentukan'} |
          {' '}
          {new Date(competition.dateStart).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })} -
          {' '}
          {new Date(competition.dateEnd).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
        </p>
      </div>
      {/* ---------------------------------- */}

      {/* --- Form Tambah Kategori Baru --- */}
      <CategoryForm competitionId={competition.id} onCategoryCreated={fetchDetails} />
      {/* ------------------------------- */}

      <hr className="my-6 border-gray-300"/>

      {/* --- Daftar Kategori & Detailnya --- */}
      <h2 className="text-2xl font-bold mb-4">Daftar Kategori & Pertandingan</h2>
      <div className="space-y-6">
        {competition.categories.length === 0 && (
          <p className="text-gray-500 bg-gray-50 p-4 rounded border">
            Belum ada kategori ditambahkan untuk kompetisi ini. Silakan buat menggunakan form di atas.
          </p>
        )}

        {/* Loop untuk setiap kategori */}
        {competition.categories.map((category) => (
          <div key={category.id} className="p-4 bg-white rounded-lg shadow border border-gray-200">
            {/* Header Kategori & Tombol Generate Bracket */}
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-gray-200">
              <h3 className="text-xl font-semibold">{category.name} <span className="text-base font-normal text-gray-500">({category.type})</span></h3>
              <button
                onClick={() => handleGenerateBracket(category.id)}
                disabled={category.athletes.length < 2 || category.type !== 'TANDING'} // Hanya untuk Tanding > 1 atlet
                className="bg-purple-500 hover:bg-purple-600 text-white text-xs font-semibold py-1 px-3 rounded disabled:bg-gray-400 disabled:cursor-not-allowed"
                title={category.type !== 'TANDING' ? "Hanya untuk Tanding" : (category.athletes.length < 2 ? "Min. 2 atlet" : "Buat bagan otomatis")}
              >
                Generate Bracket
              </button>
            </div>

            {/* Form Tambah Atlet */}
            <AthleteForm categoryId={category.id} onAthleteCreated={fetchDetails} />

            {/* Daftar Atlet */}
            <div className="mt-4">
              <h4 className="font-semibold text-gray-700 text-sm">Atlet Terdaftar ({category.athletes.length}):</h4>
              {category.athletes.length === 0 ? (
                 <p className="text-xs text-gray-500 italic mt-1">Belum ada atlet didaftarkan.</p>
              ) : (
                <ul className="list-disc list-inside pl-1 mt-1 text-xs space-y-1 max-h-40 overflow-y-auto bg-gray-50 p-2 rounded border">
                  {category.athletes.map((athlete) => (
                    <li key={athlete.id} className="text-gray-800">
                      {athlete.name} <span className="text-gray-500">({athlete.kontingen} / {athlete.gender})</span>
                      {/* TODO: Tambahkan tombol edit/hapus atlet */}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Form Buat Pertandingan Manual */}
             <MatchForm
                categoryId={category.id}
                athletes={category.athletes} // Kirim daftar atlet ke form match
                onMatchCreated={fetchDetails}
             />

             {/* Daftar Pertandingan */}
            <div className="mt-4">
              <h4 className="font-semibold text-gray-700 text-sm">Jadwal Pertandingan ({category.matches.length}):</h4>
               {category.matches.length === 0 ? (
                 <p className="text-xs text-gray-500 italic mt-1">Belum ada pertandingan dibuat.</p>
               ) : (
                 <div className="overflow-x-auto mt-1 border rounded">
                   <table className="min-w-full divide-y divide-gray-200 text-xs">
                     <thead className="bg-gray-100">
                       <tr>
                         <th className="px-3 py-2 text-left font-medium text-gray-600 uppercase">Partai</th>
                         <th className="px-3 py-2 text-left font-medium text-gray-600 uppercase">Gel.</th>
                         <th className="px-3 py-2 text-left font-medium text-gray-600 uppercase">Sudut Biru</th>
                         <th className="px-3 py-2 text-left font-medium text-gray-600 uppercase">Sudut Merah</th>
                         <th className="px-3 py-2 text-left font-medium text-gray-600 uppercase">Status</th>
                         <th className="px-3 py-2 text-left font-medium text-gray-600 uppercase">Aksi</th>
                       </tr>
                     </thead>
                     <tbody className="bg-white divide-y divide-gray-200">
                       {/* Urutkan berdasarkan nomor partai */}
                       {category.matches.sort((a,b)=> a.matchNumber - b.matchNumber).map((match) => (
                         <tr key={match.id} className="hover:bg-gray-50">
                           <td className="px-3 py-2 whitespace-nowrap font-medium">{match.matchNumber}</td>
                           <td className="px-3 py-2 whitespace-nowrap">{match.gelanggang}</td>
                           <td className="px-3 py-2 whitespace-nowrap text-blue-700">{match.athleteBlue?.name || 'N/A'}</td>
                           <td className="px-3 py-2 whitespace-nowrap text-red-700">{match.athleteRed?.name || (category.type !== 'TANDING' ? '-' : 'N/A')}</td>
                           <td className="px-3 py-2 whitespace-nowrap">
                              <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                match.status === 'FINISHED' ? 'bg-green-100 text-green-800' :
                                match.status === 'ONGOING' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-gray-100 text-gray-800'
                              }`}>
                                {match.status}
                              </span>
                           </td>
                           <td className="px-3 py-2 whitespace-nowrap">
                              <Link href={`/display/${match.id}`} target="_blank" className="text-indigo-600 hover:text-indigo-800 mr-2 font-medium">Display</Link>
                              <Link href={`/dewan/${match.id}`} target="_blank" className="text-green-600 hover:text-green-800 mr-2 font-medium">Dewan</Link>
                              {/* TODO: Tambah link Juri jika diperlukan */}
                              {/* TODO: Tambah tombol edit/hapus match */}
                           </td>
                         </tr>
                       ))}
                     </tbody>
                   </table>
                 </div>
               )}
            </div>
          </div>
        ))}
      </div>
      {/* ---------------------------------- */}
    </div>
  );
}