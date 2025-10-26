'use client';

import { useState, useEffect } from 'react';
import { useSocket } from '@/context/SocketProvider';
// Kita perlu tipe TgrScoreSheet dari backend
import type { TgrScoreSheetData } from '@/../backend/src/types/socket.types';
// Solusi lebih baik: Definisikan tipe TgrScoreSheet di socket.types.ts

// Mari kita asumsikan Tipe Sederhana untuk sekarang:
type SimpleScoreSheet = { juriId: string, totalNilai: number };

export default function LiveScoreboardTGR({ matchId, juriList }: { 
  matchId: string, 
  juriList: { id: string, username: string }[] // Daftar juri dari admin
}) {
  const socket = useSocket();
  const [submittedJuri, setSubmittedJuri] = useState<string[]>([]);
  const [finalScore, setFinalScore] = useState<number | null>(null);
  const [allScores, setAllScores] = useState<SimpleScoreSheet[]>([]);

  useEffect(() => {
    if (socket) {
      // Dengarkan event "tgr:judge-submitted"
      socket.on('tgr:judge-submitted', (data: { juriId: string }) => {
        setSubmittedJuri(prev => [...new Set([...prev, data.juriId])]);
      });

      // Dengarkan event "tgr:final-score"
      socket.on('tgr:final-score', (data: { finalScore: number }) => {
        setFinalScore(data.finalScore);
      });

      // Dengarkan event "tgr:all-scores"
      socket.on('tgr:all-scores', (scores: SimpleScoreSheet[]) => {
        setAllScores(scores.sort((a,b) => a.totalNilai - b.totalNilai));
      });

      return () => {
        socket.off('tgr:judge-submitted');
        socket.off('tgr:final-score');
        socket.off('tgr:all-scores');
      };
    }
  }, [socket, matchId]);

  const getJuriStatus = (juriId: string) => {
    return submittedJuri.includes(juriId) ? '✔️ Submitted' : '... Menilai';
  };

  // Style untuk nilai yang dibuang (tertinggi/terendah)
  const getScoreStyle = (index: number) => {
    if (allScores.length <= 2) return '';
    if (index === 0 || index === allScores.length - 1) {
      return 'line-through text-red-500'; // Coret
    }
    return 'text-green-400 font-bold'; // Masuk hitungan
  };

  return (
    <div className="w-full h-full flex flex-col p-8 bg-black text-white">
      <header className="text-center mb-10">
        <h1 className="text-5xl font-bold">PENILAIAN SENI TUNGGAL</h1>
        <h2 className="text-3xl text-gray-400">Nama Atlet / Kontingen</h2>
      </header>

      {/* Tampilan Utama */}
      <main className="flex-1 flex items-center justify-center">
        {finalScore === null ? (
          <div className="text-6xl text-yellow-400 animate-pulse">
            Menunggu Hasil...
          </div>
        ) : (
          <div>
            <span className="text-4xl">Skor Akhir:</span>
            <h1 className="text-[15rem] font-black leading-none text-yellow-300">
              {finalScore.toFixed(3)}
            </h1>
          </div>
        )}
      </main>

      {/* Detail Skor Juri */}
      <footer className="grid grid-cols-5 gap-4">
        {juriList.map((juri, index) => (
          <div key={juri.id} className="bg-gray-800 p-4 rounded-lg text-center">
            <h4 className="text-xl font-bold">JURI {index + 1}</h4>
            <p className="text-lg text-gray-400">{getJuriStatus(juri.id)}</p>
            
            {allScores.length > 0 && finalScore !== null && (
              <div className={`text-3xl mt-2 ${getScoreStyle(allScores.findIndex(s => s.juriId === juri.id))}`}>
                {allScores.find(s => s.juriId === juri.id)?.totalNilai.toFixed(2)}
              </div>
            )}
          </div>
        ))}
      </footer>
    </div>
  );
}