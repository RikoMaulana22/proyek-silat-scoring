'use client';

import { useSocket } from '@/context/SocketProvider';
import { useAuth } from '@/context/AuthProvider';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import JuriTandingPanel from '@/components/scoring/JuriTandingPanel';

export default function JuriPage() {
  const socket = useSocket();
  const { user, isLoading: authLoading } = useAuth();
  const params = useParams();
  const matchId = params.matchId as string;
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    if (socket && matchId && user) {
      // @ts-ignore (pastikan user punya role)
      if (user.role !== 'JURI') return; 

      socket.on('connect', () => setIsConnected(true));
      socket.on('disconnect', () => setIsConnected(false));

      // Bergabung ke room
      socket.emit('join:match', matchId);

      return () => {
        socket.off('connect');
        socket.off('disconnect');
      };
    }
  }, [socket, matchId, user]);

  if (authLoading) return <div className="text-white">Loading auth...</div>;
  if (!user || user.role !== 'JURI') {
    return <div className="text-red-500">Akses Ditolak. Hanya untuk Juri.</div>;
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="p-4 bg-gray-800 flex justify-between items-center">
        <h1 className="text-2xl font-bold">Panel Juri - Match {matchId}</h1>
        <div className={`w-4 h-4 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
      </header>
      <main>
        <JuriTandingPanel matchId={matchId} />
      </main>
    </div>
  );
}