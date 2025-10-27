'use client';

import { useState } from 'react';
import { useAuth } from '@/context/AuthProvider';
import { useRouter } from 'next/navigation';

export default function AdminLoginPage() { // <-- Ubah nama fungsi
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      // Logika login tetap sama, backend yang menentukan role
      await login(username, password);
      // Pengalihan berdasarkan role mungkin terjadi di AuthProvider atau middleware,
      // tapi kita bisa asumsikan admin diarahkan ke dashboard
      router.push('/dewan-dashboard');
    } catch (err) {
      setError('Login gagal. Cek kembali username dan password.');
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gray-100"> {/* Tambah warna latar */}
      <div className="w-full max-w-xs">
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-lg rounded px-8 pt-6 pb-8 mb-4" 
        >
          {/* --- UBAH JUDUL DI SINI --- */}
          <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
            Login Dewan
          </h1>
          {/* ------------------------- */}
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="username">
              Username
            </label>
            <input
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="username"
              type="text"
              placeholder="Username Dewan" // Placeholder diperbarui
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
              Password
            </label>
            <input
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline"
              id="password"
              type="password"
              placeholder="******************"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {error && <p className="text-red-500 text-xs italic mb-4">{error}</p>}
          <div className="flex items-center justify-center"> {/* Tombol di tengah */}
            <button
              className="bg-blue-600 hover:bg-blue-800 text-white font-bold py-2 px-6 rounded focus:outline-none focus:shadow-outline transition duration-150 ease-in-out" // Style diperbarui
              type="submit"
            >
              Masuk
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}