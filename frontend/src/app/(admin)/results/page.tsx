// frontend/src/app/(admin)/results/page.tsx
'use client';

import { useState, useEffect } from 'react';
import api from '@/lib/api';

// Definisikan tipe data sementara untuk hasil match (sesuaikan nanti)
interface MatchResult {
  id: string;
  categoryName: string; // Nama kategori
  matchNumber: number;
  gelanggang: number;
  athleteBlueName?: string; // Nama atlet biru (bisa null/kosong u/ TGR)
  athleteRedName?: string; // Nama atlet merah (bisa null/kosong u/ TGR)
  finalScoreBlue?: number; // Skor akhir biru (Tanding)
  finalScoreRed?: number; // Skor akhir merah (Tanding)
  finalScoreTGR?: number; // Skor akhir TGR
  winnerName?: string; // Nama pemenang
  status: string; // Status match (FINISHED, etc.)
}

export default function MatchResultsPage() {
  const [results, setResults] = useState<MatchResult[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchResults = async () => {
      setIsLoading(true);
      setError('');
      try {
        // TODO: Buat endpoint backend di /api/matches/results (atau sejenisnya)
        // Endpoint ini harus join data Match, Category, Athlete
        // dan hanya mengambil match yang statusnya FINISHED
        // const { data } = await api.get('/api/matches/results');
        // setResults(data);

        // Data dummy sementara
        console.warn("Menggunakan data dummy untuk hasil pertandingan. Buat endpoint backend '/api/matches/results'.");
        setResults([
           { id: 'match1', categoryName: 'Tanding Kelas A Putra', matchNumber: 1, gelanggang: 1, athleteBlueName: 'Atlet Biru A', athleteRedName: 'Atlet Merah B', finalScoreBlue: 15, finalScoreRed: 10, winnerName: 'Atlet Biru A', status: 'FINISHED' },
           { id: 'match2', categoryName: 'Tunggal Putri', matchNumber: 1, gelanggang: 2, athleteBlueName: 'Atlet Tunggal C', finalScoreTGR: 9.92, winnerName: 'Atlet Tunggal C', status: 'FINISHED' }
        ]);
        // Akhir data dummy

      } catch (err) {
        console.error('Gagal fetch hasil pertandingan:', err);
        setError('Gagal memuat hasil pertandingan.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchResults();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-gray-900">Hasil Pertandingan</h1>

      <div className="bg-white p-6 rounded-lg shadow-md">
        {isLoading && <p className="text-gray-500">Memuat hasil...</p>}
        {error && <p className="text-red-500">{error}</p>}

        {!isLoading && !error && (
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Gelanggang</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Partai</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kategori</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sudut Biru</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sudut Merah</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Skor Biru/TGR</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Skor Merah</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Pemenang</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {results.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-6 py-4 text-center text-sm text-gray-500">
                    Belum ada hasil pertandingan yang selesai.
                  </td>
                </tr>
              )}
              {results.map((match) => (
                <tr key={match.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{match.gelanggang}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{match.matchNumber}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{match.categoryName}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600">{match.athleteBlueName || '-'}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-red-600">{match.athleteRedName || '-'}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">{match.finalScoreBlue ?? match.finalScoreTGR?.toFixed(3) ?? '-'}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">{match.finalScoreRed ?? '-'}</td>
                   <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-green-600">{match.winnerName || 'N/A'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}