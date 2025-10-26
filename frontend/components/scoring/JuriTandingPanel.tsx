'use client';

import { useSocket } from '@/context/SocketProvider';
import { useAuth } from '@/context/AuthProvider';
import { useState } from 'react';

// --- PERBAIKAN DI SINI ---
// Hapus import '@prisma/client' dan ganti dengan ini:
import type { ScoreType } from '@/../backend/src/types/socket.types';

type AthleteColor = 'blue' | 'red';

export default function JuriTandingPanel({ matchId }: { matchId: string }) {
  const socket = useSocket();
  const { user } = useAuth(); // Untuk juriId
  const [lastClicked, setLastClicked] = useState<string | null>(null);

  const handleScoreClick = (athleteId: AthleteColor, value: 1 | 2 | 3, scoreType: ScoreType) => {
    // Pengecekan ini sudah memastikan 'user' tidak null
    if (!socket || !user) return;
    
    // Jadi, kita bisa akses user.id dengan aman
    const juriId = user.id;

    // Kirim data ke server
    socket.emit('score:point', {
      matchId,
      juriId,
      athleteId,
      value,
      scoreType,
    });

    // Feedback visual
    const clickKey = `${athleteId}-${value}`;
    setLastClicked(clickKey);
    setTimeout(() => setLastClicked(null), 500); // Hilang setelah 0.5d
  };

  // Helper untuk style feedback
  const getButtonStyle = (key: string) => {
    return lastClicked === key
      ? 'bg-yellow-400 scale-105' // Style saat diklik
      : 'bg-opacity-70 hover:bg-opacity-100'; // Style normal
  };

  return (
    <div className="grid grid-cols-2 gap-4 p-4">
      {/* Sudut Biru */}
      <div className="flex flex-col gap-3">
        <h2 className="text-3xl font-bold text-center text-blue-500">BIRU</h2>
        <button
          onClick={() => handleScoreClick('blue', 1, 'PUKULAN')}
          className={`p-6 text-2xl font-bold text-white bg-blue-600 rounded-lg transition-all ${getButtonStyle('blue-1')}`}
        >
          Pukulan (+1)
        </button>
        <button
          onClick={() => handleScoreClick('blue', 2, 'TENDANGAN')}
          className={`p-6 text-2xl font-bold text-white bg-blue-700 rounded-lg transition-all ${getButtonStyle('blue-2')}`}
        >
          Tendangan (+2)
        </button>
        <button
          onClick={() => handleScoreClick('blue', 3, 'JATUHAN_SAH')}
          className={`p-6 text-2xl font-bold text-white bg-blue-800 rounded-lg transition-all ${getButtonStyle('blue-3')}`}
        >
          Jatuhan (+3)
        </button>
      </div>

      {/* Sudut Merah */}
      <div className="flex flex-col gap-3">
        <h2 className="text-3xl font-bold text-center text-red-500">MERAH</h2>
        <button
          onClick={() => handleScoreClick('red', 1, 'PUKULAN')}
          className={`p-6 text-2xl font-bold text-white bg-red-600 rounded-lg transition-all ${getButtonStyle('red-1')}`}
        >
          Pukulan (+1)
        </button>
        <button
          onClick={() => handleScoreClick('red', 2, 'TENDANGAN')}
          className={`p-6 text-2xl font-bold text-white bg-red-700 rounded-lg transition-all ${getButtonStyle('red-2')}`}
        >
          Tendangan (+2)
        </button>
        <button
          onClick={() => handleScoreClick('red', 3, 'JATUHAN_SAH')}
          className={`p-6 text-2xl font-bold text-white bg-red-800 rounded-lg transition-all ${getButtonStyle('red-3')}`}
        >
          Jatuhan (+3)
        </button>
      </div>
    </div>
  );
}