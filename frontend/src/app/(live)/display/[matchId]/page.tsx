'use client';

import { useSocket } from '@/context/SocketProvider';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import LiveScoreboard from '@/components/scoring/LiveScoreboard';
// Impor tipe state
import type { MatchState } from '@/../backend/src/types/socket.types'; 

export default function DisplayPage() {
  const socket = useSocket();
  const params = useParams();
  const matchId = params.matchId as string;
  
  // State untuk menyimpan semua data pertandingan
  const [matchState, setMatchState] = useState<MatchState | null>(null);

  useEffect(() => {
    if (socket && matchId) {
      // 1. Bergabung ke room
      socket.emit('join:match', matchId);

      // 2. Mendengarkan SATU event utama
      socket.on('update:state', (newState: MatchState) => {
        setMatchState(newState);
      });
      
      // 3. Menangani error
      socket.on('error', (msg: string) => {
        console.error(msg);
      });

      return () => {
        socket.off('update:state');
        socket.off('error');
      };
    }
  }, [socket, matchId]);

  return (
    <div className="min-h-screen bg-black">
      <LiveScoreboard state={matchState} />
    </div>
  );
}