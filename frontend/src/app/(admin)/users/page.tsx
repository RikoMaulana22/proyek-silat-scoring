// frontend/src/app/(admin)/users/page.tsx
'use client';

import { useState, useEffect } from 'react';
import UserForm from '@/components/forms/UserForm';
import api from '@/lib/api';

interface User {
  id: string;
  username: string;
  role: string;
}

export default function ManageUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [isLoadingUsers, setIsLoadingUsers] = useState(true);
  const [fetchError, setFetchError] = useState('');

  const fetchUsers = async () => {
    setIsLoadingUsers(true);
    setFetchError('');
    try {
      // --- PERBAIKI URL DI SINI ---
      const { data } = await api.get('/api/auth/users'); // <-- Ubah dari /api/users
      // --------------------------
      setUsers(data);
    } catch (error) {
      console.error("Gagal fetch users:", error);
      setFetchError('Gagal memuat daftar user.');
    } finally {
      setIsLoadingUsers(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleUserCreated = () => {
    fetchUsers();
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-gray-900">Manajemen Akun User</h1>
      <UserForm onUserCreated={handleUserCreated} />
      <hr className="my-8 border-gray-300" />
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Daftar User</h2>
        {/* ... (kode tabel tetap sama) ... */}
         {isLoadingUsers && <p className="text-gray-500">Memuat user...</p>}
         {fetchError && <p className="text-red-500">{fetchError}</p>}
         {!isLoadingUsers && !fetchError && (
             <table className="min-w-full divide-y divide-gray-200">
                 {/* ... thead ... */}
                 <tbody className="bg-white divide-y divide-gray-200">
                 {users.length === 0 && (
                     <tr>
                     <td colSpan={2} className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                         Belum ada user Juri atau Dewan.
                     </td>
                     </tr>
                 )}
                 {users.map((user) => (
                     <tr key={user.id}>
                     <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                         {user.username}
                     </td>
                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                         {user.role}
                     </td>
                     </tr>
                 ))}
                 </tbody>
             </table>
         )}
      </div>
    </div>
  );
}