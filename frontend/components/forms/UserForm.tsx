// frontend/components/forms/UserForm.tsx
'use client';

import { useState } from 'react';
import api from '@/lib/api';

// Definisikan tipe Role yang bisa dibuat oleh Admin
type CreatableRole = 'JURI' | 'DEWAN'; // Sesuaikan jika ada role lain (misal OPERATOR)

interface UserFormProps {
  onUserCreated?: () => void; // Opsional: callback jika ingin refresh daftar user
}

export default function UserForm({ onUserCreated }: UserFormProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<CreatableRole>('JURI'); // Default JURI
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsLoading(true);

    // Validasi sederhana
    if (password.length < 6) {
      setError('Password minimal 6 karakter.');
      setIsLoading(false);
      return;
    }

    try {
      await api.post('/api/auth/register', {
        username,
        password,
        role,
      });
      // Reset form
      setUsername('');
      setPassword('');
      setRole('JURI');
      setSuccess(`Akun ${role} "${username}" berhasil dibuat.`);
      if (onUserCreated) {
        onUserCreated(); // Panggil callback jika ada
      }
    } catch (err: any) {
      // Tangani error spesifik dari backend jika ada
      const message = err.response?.data?.message || 'Gagal membuat akun. Username mungkin sudah digunakan.';
      setError(message);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md mb-8">
      <h3 className="text-xl font-bold mb-4 text-gray-800">Buat Akun Juri / Dewan (KP) Baru</h3>
      {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
      {success && <p className="text-green-500 text-sm mb-4">{success}</p>}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Username */}
        <div>
          <label htmlFor="username" className="block text-sm font-medium text-gray-700">
            Username
          </label>
          <input
            type="text"
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-black"
            placeholder="Contoh: juri1_gel1 atau dewan_gel1"
            required
          />
           <p className="text-xs text-gray-500 mt-1">Saran: Gunakan format `nama_peranNomor_gelNomor`.</p>
        </div>

        {/* Password */}
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700">
            Password
          </label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-black"
            minLength={6}
            required
          />
           <p className="text-xs text-gray-500 mt-1">Minimal 6 karakter.</p>
        </div>

        {/* Role */}
        <div>
          <label htmlFor="role" className="block text-sm font-medium text-gray-700">
            Role / Peran
          </label>
          <select
            id="role"
            value={role}
            onChange={(e) => setRole(e.target.value as CreatableRole)}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-black bg-white"
            required
          >
            <option value="JURI">Juri</option>
            <option value="DEWAN">Dewan (KP)</option>
            {/* Tambahkan OPERATOR jika perlu */}
            {/* <option value="OPERATOR">Operator</option> */}
          </select>
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="mt-4 w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded disabled:bg-gray-400"
      >
        {isLoading ? 'Menyimpan...' : 'Simpan Akun'}
      </button>
    </form>
  );
}