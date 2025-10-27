// frontend/components/forms/MatchForm.tsx
'use client';

import { useState } from 'react';
import api from '@/lib/api';

// Terima daftar atlet sebagai props
interface AthleteOption {
  id: string;
  name: string;
  kontingen: string;
}

interface MatchFormProps {
  categoryId: string;
  athletes: AthleteOption[]; // Daftar atlet di kategori ini
  onMatchCreated: () => void; // Callback untuk refresh
}

export default function MatchForm({ categoryId, athletes, onMatchCreated }: MatchFormProps) {
  const [athleteBlueId, setAthleteBlueId] = useState('');
  const [athleteRedId, setAthleteRedId] = useState('');
  const [gelanggang, setGelanggang] = useState(1);
  const [matchNumber, setMatchNumber] = useState(1);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Filter atlet yang tersedia (belum dipilih)
  const availableAthletesBlue = athletes.filter(a => a.id !== athleteRedId);
  const availableAthletesRed = athletes.filter(a => a.id !== athleteBlueId);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsLoading(true);

    if (athleteBlueId === athleteRedId && athleteBlueId !== '') {
         setError('Atlet Biru dan Merah tidak boleh sama.');
         setIsLoading(false);
         return;
    }

    try {
      await api.post('/api/matches', {
        categoryId,
        gelanggang,
        matchNumber,
        athleteBlueId,
        athleteRedId: athleteRedId || null, // Kirim null jika sudut merah kosong (misal TGR)
      });
      // Reset form (opsional, mungkin ingin increment matchNumber)
      setAthleteBlueId('');
      setAthleteRedId('');
      // setMatchNumber(prev => prev + 1); // Auto increment nomor partai
      setSuccess(`Pertandingan #${matchNumber} berhasil dibuat.`);
      onMatchCreated();
    } catch (err: any) {
      const message = err.response?.data?.message || 'Gagal membuat pertandingan.';
      setError(message);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="my-4 p-3 bg-gray-50 border border-gray-200 rounded">
      <h4 className="font-semibold text-gray-700 mb-2">Buat Pertandingan Baru (Manual)</h4>
      {error && <p className="text-red-500 text-xs mb-2">{error}</p>}
      {success && <p className="text-green-500 text-xs mb-2">{success}</p>}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        {/* Atlet Biru */}
        <div>
          <label htmlFor={`match-blue-${categoryId}`} className="block text-xs font-medium text-gray-600">
            Sudut Biru
          </label>
          <select
            id={`match-blue-${categoryId}`}
            value={athleteBlueId}
            onChange={(e) => setAthleteBlueId(e.target.value)}
            className="mt-1 block w-full px-2 py-1 border border-gray-300 rounded-md shadow-sm text-sm text-black bg-white"
            required
          >
            <option value="">-- Pilih Atlet Biru --</option>
            {availableAthletesBlue.map(a => (
              <option key={a.id} value={a.id}>{a.name} ({a.kontingen})</option>
            ))}
          </select>
        </div>

        {/* Atlet Merah (Opsional untuk TGR) */}
        <div>
          <label htmlFor={`match-red-${categoryId}`} className="block text-xs font-medium text-gray-600">
            Sudut Merah (Kosongkan u/ TGR)
          </label>
          <select
            id={`match-red-${categoryId}`}
            value={athleteRedId}
            onChange={(e) => setAthleteRedId(e.target.value)}
            className="mt-1 block w-full px-2 py-1 border border-gray-300 rounded-md shadow-sm text-sm text-black bg-white"
          >
            <option value="">-- Pilih Atlet Merah --</option>
             {availableAthletesRed.map(a => (
              <option key={a.id} value={a.id}>{a.name} ({a.kontingen})</option>
            ))}
          </select>
        </div>

        {/* Gelanggang */}
         <div>
          <label htmlFor={`match-gel-${categoryId}`} className="block text-xs font-medium text-gray-600">
            Gelanggang
          </label>
          <input
            type="number"
            id={`match-gel-${categoryId}`}
            value={gelanggang}
            min="1"
            max="10" // Sesuai permintaan
            onChange={(e) => setGelanggang(parseInt(e.target.value) || 1)}
            className="mt-1 block w-full px-2 py-1 border border-gray-300 rounded-md shadow-sm text-sm text-black"
            required
          />
        </div>

         {/* Nomor Partai */}
         <div>
          <label htmlFor={`match-num-${categoryId}`} className="block text-xs font-medium text-gray-600">
            No. Partai
          </label>
          <input
            type="number"
            id={`match-num-${categoryId}`}
            value={matchNumber}
            min="1"
            onChange={(e) => setMatchNumber(parseInt(e.target.value) || 1)}
            className="mt-1 block w-full px-2 py-1 border border-gray-300 rounded-md shadow-sm text-sm text-black"
            required
          />
        </div>
      </div>
      <button
        type="submit"
        disabled={isLoading}
        className="mt-3 w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-1 px-3 text-sm rounded disabled:bg-gray-400"
      >
        {isLoading ? 'Membuat...' : 'Buat Pertandingan'}
      </button>
    </form>
  );
}