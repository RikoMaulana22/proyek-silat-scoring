'use client';

import { useSocket } from '@/context/SocketProvider';
import { useAuth } from '@/context/AuthProvider';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';

// --- PERBAIKAN DI SINI ---
// Hapus baris lama '@prisma/client' dan ganti dengan ini:
import type { PenaltyType } from '@/../backend/src/types/socket.types';

export default function DewanPage() {
  const socket = useSocket();
  const { user, isLoading: authLoading } = useAuth();
  const params = useParams();
  const matchId = params.matchId as string;
  const [newRound, setNewRound] = useState(2);

  useEffect(() => {
    if (socket && matchId && user) {
      // @ts-ignore
      if (user.role !== 'DEWAN') return;
      socket.emit('join:match', matchId);
    }
  }, [socket, matchId, user]);

  const handleTimer = (action: 'start' | 'stop' | 'reset') => {
    socket?.emit('timer:control', { matchId, action, round: newRound });
  };

  const handlePenalty = (athleteId: 'blue' | 'red', penaltyType: PenaltyType) => {
    socket?.emit('penalty:add', { matchId, athleteId, penaltyType });
  };
  
  if (authLoading) return <div className="text-white">Loading auth...</div>;
  // @ts-ignore
  if (!user || user.role !== 'DEWAN') {
    return <div className="text-red-500">Akses Ditolak. Hanya untuk Dewan.</div>;
  }

  return (
    <div className="min-h-screen bg-gray-800 text-white p-6">
      <h1 className="text-3xl font-bold mb-6">Panel Dewan - Match {matchId}</h1>
      
      {/* Kontrol Timer */}
      <div className="bg-gray-700 p-4 rounded-lg mb-6">
        <h2 className="text-xl font-bold mb-4">Timer & Babak</h2>
        <div className="flex gap-4 items-center">
          <button onClick={() => handleTimer('start')} className="bg-green-500 p-3 rounded-lg">START</button>
          <button onClick={() => handleTimer('stop')} className="bg-yellow-500 p-3 rounded-lg">STOP</button>
          <button onClick={() => handleTimer('reset')} className="bg-red-500 p-3 rounded-lg">RESET/BABAK BARU</button>
          <input 
            type="number" 
            value={newRound} 
            onChange={(e) => setNewRound(parseInt(e.target.value))}
            className="w-20 p-3 rounded-lg text-black"
          />
        </div>
      </div>

      {/* Kontrol Penalti */}
      <div className="grid grid-cols-2 gap-6">
        {/* Penalti Biru */}
        <div className="bg-blue-900 p-4 rounded-lg">
          <h3 className="text-lg font-bold mb-2">Penalti BIRU</h3>
          <button onClick={() => handlePenalty('blue', 'TEGURAN_1')} className="bg-yellow-600 p-2 rounded w-full mb-2">Teguran 1 (-1)</button>
          <button onClick={() => handlePenalty('blue', 'TEGURAN_2')} className="bg-yellow-700 p-2 rounded w-full mb-2">Teguran 2 (-2)</button>
          <button onClick={() => handlePenalty('blue', 'PERINGATAN_1')} className="bg-red-600 p-2 rounded w-full mb-2">Peringatan 1 (-5)</button>
        </div>
        {/* Penalti Merah */}
        <div className="bg-red-900 p-4 rounded-lg">
          <h3 className="text-lg font-bold mb-2">Penalti MERAH</h3>
          <button onClick={() => handlePenalty('red', 'TEGURAN_1')} className="bg-yellow-600 p-2 rounded w-full mb-2">Teguran 1 (-1)</button>
          <button onClick={() => handlePenalty('red', 'TEGURAN_2')} className="bg-yellow-700 p-2 rounded w-full mb-2">Teguran 2 (-2)</button>
          <button onClick={() => handlePenalty('red', 'PERINGATAN_1')} className="bg-red-600 p-2 rounded w-full mb-2">Peringatan 1 (-5)</button>
        </div>
      </div>
    </div>
  );
}