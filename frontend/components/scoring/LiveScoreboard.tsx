'use client';

// Impor tipe state dari backend
import type { MatchState } from '@/../backend/src/types/socket.types'; 

// Helper untuk format timer
const formatTime = (seconds: number) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
};

export default function LiveScoreboard({ state }: { state: MatchState | null }) {
  if (!state) {
    return (
      <div className="text-white text-4xl font-bold">
        Menunggu data pertandingan...
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col p-8 bg-black text-white">
      {/* Header Info */}
      <header className="flex justify-between items-center mb-6">
        <div className="text-3xl font-bold">GELANGGANG 1</div>
        <div className="text-5xl font-bold text-yellow-400">
          BABAK {state.round}
        </div>
        <div className="text-8xl font-bold text-green-500">
          {formatTime(state.timer)}
        </div>
      </header>

      {/* Skor Utama */}
      <main className="flex-1 grid grid-cols-2 gap-4">
        {/* Skor Biru */}
        <div className="bg-blue-800 flex flex-col justify-center items-center rounded-lg p-10">
          <h2 className="text-5xl font-bold mb-8">SUDUT BIRU</h2>
          <div className="text-[20rem] font-black leading-none">
            {state.blueScore}
          </div>
        </div>
        {/* Skor Merah */}
        <div className="bg-red-800 flex flex-col justify-center items-center rounded-lg p-10">
          <h2 className="text-5xl font-bold mb-8">SUDUT MERAH</h2>
          <div className="text-[20rem] font-black leading-none">
            {state.redScore}
          </div>
        </div>
      </main>

      {/* Footer Penalti */}
      <footer className="grid grid-cols-2 gap-4 mt-6">
        {/* Penalti Biru */}
        <div className="bg-gray-700 p-4 rounded-lg">
          <h3 className="text-xl font-bold mb-2">Hukuman Biru:</h3>
          <div className="flex gap-2">
            {state.bluePenalties.map((penalty, i) => (
              <span key={i} className="bg-yellow-500 text-black px-3 py-1 rounded">
                {penalty.replace('_', ' ')}
              </span>
            ))}
          </div>
        </div>
        {/* Penalti Merah */}
        <div className="bg-gray-700 p-4 rounded-lg">
          <h3 className="text-xl font-bold mb-2">Hukuman Merah:</h3>
          <div className="flex gap-2">
            {state.redPenalties.map((penalty, i) => (
              <span key={i} className="bg-yellow-500 text-black px-3 py-1 rounded">
                {penalty.replace('_', ' ')}
              </span>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}