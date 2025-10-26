'use client';

import { useState } from 'react';
import api from '@/lib/api';

// Prop untuk memberi tahu parent component agar me-refresh data
interface CompetitionFormProps {
  onCompetitionCreated: () => void;
}

export default function CompetitionForm({ onCompetitionCreated }: CompetitionFormProps) {
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [dateStart, setDateStart] = useState('');
  const [dateEnd, setDateEnd] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await api.post('/api/competitions', {
        name,
        location,
        dateStart,
        dateEnd,
      });
      // Reset form
      setName('');
      setLocation('');
      setDateStart('');
      setDateEnd('');
      // Beri tahu parent untuk refresh
      onCompetitionCreated();
    } catch (err) {
      setError('Gagal membuat kompetisi. Cek kembali data Anda.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md mb-8">
      <h3 className="text-xl font-bold mb-4 text-gray-800">Buat Kompetisi Baru</h3>
      {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700">
            Nama Kompetisi
          </label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-black"
            required
          />
        </div>
        <div>
          <label htmlFor="location" className="block text-sm font-medium text-gray-700">
            Lokasi
          </label>
          <input
            type="text"
            id="location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-black"
            required
          />
        </div>
        <div>
          <label htmlFor="dateStart" className="block text-sm font-medium text-gray-700">
            Tanggal Mulai
          </label>
          <input
            type="date"
            id="dateStart"
            value={dateStart}
            onChange={(e) => setDateStart(e.target.value)}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-black"
            required
          />
        </div>
        <div>
          <label htmlFor="dateEnd" className="block text-sm font-medium text-gray-700">
            Tanggal Selesai
          </label>
          <input
            type="date"
            id="dateEnd"
            value={dateEnd}
            onChange={(e) => setDateEnd(e.target.value)}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-black"
            required
          />
        </div>
      </div>
      <button
        type="submit"
        disabled={isLoading}
        className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded disabled:bg-gray-400"
      >
        {isLoading ? 'Menyimpan...' : 'Simpan Kompetisi'}
      </button>
    </form>
  );
}