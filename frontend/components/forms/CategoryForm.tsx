// frontend/components/forms/CategoryForm.tsx
'use client';

import { useState } from 'react';
import api from '@/lib/api';

interface CategoryFormProps {
  competitionId: string;
  onCategoryCreated: () => void; // Callback untuk refresh
}

// Opsi Tipe Pertandingan dari Enum Prisma
const matchTypes = ['TANDING', 'TUNGGAL', 'GANDA', 'REGU'];

export default function CategoryForm({ competitionId, onCategoryCreated }: CategoryFormProps) {
  const [name, setName] = useState('');
  const [type, setType] = useState(matchTypes[0]); // Default TANDING
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsLoading(true);

    try {
      await api.post('/api/categories', { // Panggil endpoint createCategory
        name,
        type,
        competitionId, // Kirim ID kompetisi
      });
      // Reset form
      setName('');
      setType(matchTypes[0]);
      setSuccess(`Kategori "${name}" (${type}) berhasil ditambahkan.`);
      onCategoryCreated(); // Panggil callback
    } catch (err: any) {
      const message = err.response?.data?.message || 'Gagal menambahkan kategori.';
      setError(message);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-8 p-4 bg-gray-50 border border-blue-200 rounded-lg shadow">
      <h3 className="text-lg font-semibold text-gray-700 mb-3">Tambah Kategori Baru</h3>
      {error && <p className="text-red-500 text-xs mb-2">{error}</p>}
      {success && <p className="text-green-500 text-xs mb-2">{success}</p>}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Nama Kategori */}
        <div>
          <label htmlFor={`cat-name-${competitionId}`} className="block text-sm font-medium text-gray-600">
            Nama Kategori
          </label>
          <input
            type="text"
            id={`cat-name-${competitionId}`}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-sm text-black"
            placeholder="Contoh: Tanding Kelas A Putra, Tunggal Putri Pra Remaja"
            required
          />
        </div>

        {/* Tipe Kategori */}
        <div>
          <label htmlFor={`cat-type-${competitionId}`} className="block text-sm font-medium text-gray-600">
            Tipe Pertandingan
          </label>
          <select
             id={`cat-type-${competitionId}`}
             value={type}
             onChange={(e) => setType(e.target.value)}
             className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-sm text-black bg-white"
             required
          >
             {matchTypes.map(option => <option key={option} value={option}>{option}</option>)}
          </select>
        </div>
      </div>
      <button
        type="submit"
        disabled={isLoading}
        className="mt-4 w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 text-sm rounded disabled:bg-gray-400"
      >
        {isLoading ? 'Menyimpan...' : 'Tambah Kategori'}
      </button>
    </form>
  );
}