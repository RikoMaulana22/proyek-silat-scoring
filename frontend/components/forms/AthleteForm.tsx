// frontend/components/forms/AthleteForm.tsx
'use client';

import { useState } from 'react';
import api from '@/lib/api';

interface AthleteFormProps {
  categoryId: string;
  onAthleteCreated: () => void; // Callback untuk refresh daftar atlet
}

// Opsi Gender (bisa disesuaikan jika perlu Enum di backend)
const genderOptions = ['Putra', 'Putri', 'Campuran']; // Contoh

export default function AthleteForm({ categoryId, onAthleteCreated }: AthleteFormProps) {
  const [name, setName] = useState('');
  const [kontingen, setKontingen] = useState('');
  const [gender, setGender] = useState(genderOptions[0]); // Default ke opsi pertama
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsLoading(true);

    try {
      await api.post('/api/athletes', {
        name,
        kontingen,
        gender,
        categoryId, // Kirim categoryId dari props
      });
      // Reset form
      setName('');
      setKontingen('');
      setGender(genderOptions[0]);
      setSuccess(`Atlet "${name}" berhasil ditambahkan.`);
      onAthleteCreated(); // Panggil callback
    } catch (err: any) {
      const message = err.response?.data?.message || 'Gagal menambahkan atlet.';
      setError(message);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="my-4 p-3 bg-gray-50 border border-gray-200 rounded">
      <h4 className="font-semibold text-gray-700 mb-2">Daftarkan Atlet Baru</h4>
      {error && <p className="text-red-500 text-xs mb-2">{error}</p>}
      {success && <p className="text-green-500 text-xs mb-2">{success}</p>}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Nama Atlet */}
        <div>
          <label htmlFor={`athlete-name-${categoryId}`} className="block text-xs font-medium text-gray-600">
            Nama Atlet/Tim
          </label>
          <input
            type="text"
            id={`athlete-name-${categoryId}`}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 block w-full px-2 py-1 border border-gray-300 rounded-md shadow-sm text-sm text-black"
            required
          />
        </div>

        {/* Kontingen */}
        <div>
          <label htmlFor={`athlete-kontingen-${categoryId}`} className="block text-xs font-medium text-gray-600">
            Kontingen
          </label>
          <input
            type="text"
            id={`athlete-kontingen-${categoryId}`}
            value={kontingen}
            onChange={(e) => setKontingen(e.target.value)}
            className="mt-1 block w-full px-2 py-1 border border-gray-300 rounded-md shadow-sm text-sm text-black"
            required
          />
        </div>

        {/* Gender */}
        <div>
          <label htmlFor={`athlete-gender-${categoryId}`} className="block text-xs font-medium text-gray-600">
            Gender/Jenis
          </label>
          <select
             id={`athlete-gender-${categoryId}`}
             value={gender}
             onChange={(e) => setGender(e.target.value)}
             className="mt-1 block w-full px-2 py-1 border border-gray-300 rounded-md shadow-sm text-sm text-black bg-white"
             required
          >
             {genderOptions.map(option => <option key={option} value={option}>{option}</option>)}
          </select>
        </div>
      </div>
      <button
        type="submit"
        disabled={isLoading}
        className="mt-3 w-full bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-1 px-3 text-sm rounded disabled:bg-gray-400"
      >
        {isLoading ? 'Menyimpan...' : 'Tambah Atlet'}
      </button>
    </form>
  );
}