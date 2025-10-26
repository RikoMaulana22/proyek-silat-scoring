'use client';

import { useState } from 'react';
import api from '@/lib/api';
import type { ScoreType } from '@/../backend/src/types/socket.types';

type TgrScores = {
  scoreKebenaran: number;
  scoreKekayaan: number;
  scoreStamina: number;
  scoreEkspresi: number;
}
type TgrHukuman = {
  hukumanWaktu: number;
  hukumanGaris: number;
  hukumanLain: number;
}

export default function JuriTGRPanel({ matchId, onSubmitted }: { 
  matchId: string, 
  onSubmitted: () => void 
}) {
  const [scores, setScores] = useState<TgrScores>({
    scoreKebenaran: 5.0,
    scoreKekayaan: 5.0,
    scoreStamina: 5.0,
    scoreEkspresi: 5.0,
  });
  const [hukuman, setHukuman] = useState<TgrHukuman>({
    hukumanWaktu: 0.0,
    hukumanGaris: 0.0,
    hukumanLain: 0.0,
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleScoreChange = (key: keyof TgrScores, value: string) => {
    const val = parseFloat(value);
    if (val >= 0 && val <= 10) {
      setScores(prev => ({ ...prev, [key]: val }));
    }
  };

  const handleHukumanChange = (key: keyof TgrHukuman, value: string) => {
    setHukuman(prev => ({ ...prev, [key]: parseFloat(value) || 0 }));
  };

  // Kalkulasi total nilai real-time
  const totalKriteria = (scores.scoreKebenaran + scores.scoreKekayaan + scores.scoreStamina + scores.scoreEkspresi) / 4;
  const totalHukuman = hukuman.hukumanWaktu + hukuman.hukumanGaris + hukuman.hukumanLain;
  const totalNilai = (totalKriteria - totalHukuman).toFixed(2);

  const handleSubmit = async () => {
    setIsLoading(true);
    try {
      await api.post(`/api/score/tgr/${matchId}`, { scores, hukuman });
      onSubmitted(); // Memberi tahu parent (halaman juri) bahwa submit berhasil
    } catch (error) {
      console.error(error);
      alert('Gagal submit skor!');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-4 bg-gray-800 text-white rounded-lg">
      <h2 className="text-2xl font-bold mb-4">Form Penilaian Seni</h2>
      
      {/* Kriteria Penilaian */}
      <fieldset className="mb-4 border border-gray-600 p-4 rounded">
        <legend className="font-bold px-2">Kriteria Nilai (5.00 - 10.00)</legend>
        {Object.keys(scores).map((key) => (
          <div key={key} className="flex justify-between items-center mb-2">
            <label htmlFor={key} className="capitalize">{key.replace('score', '')}</label>
            <input
              type="number"
              id={key}
              step="0.01"
              min="5.0"
              max="10.0"
              value={scores[key as keyof TgrScores]}
              onChange={(e) => handleScoreChange(key as keyof TgrScores, e.target.value)}
              className="w-24 p-2 rounded text-black text-lg font-bold"
            />
          </div>
        ))}
      </fieldset>

      {/* Hukuman */}
      <fieldset className="mb-4 border border-gray-600 p-4 rounded">
        <legend className="font-bold px-2">Hukuman (Pengurangan)</legend>
        {Object.keys(hukuman).map((key) => (
          <div key={key} className="flex justify-between items-center mb-2">
            <label htmlFor={key} className="capitalize">{key.replace('hukuman', '')}</label>
            <input
              type="number"
              id={key}
              step="0.01"
              min="0"
              value={hukuman[key as keyof TgrHukuman]}
              onChange={(e) => handleHukumanChange(key as keyof TgrHukuman, e.target.value)}
              className="w-24 p-2 rounded text-black text-lg font-bold"
            />
          </div>
        ))}
      </fieldset>

      {/* Total Nilai */}
      <div className="my-6 text-center">
        <span className="text-xl">Total Nilai Anda:</span>
        <h3 className="text-6xl font-bold text-yellow-400">{totalNilai}</h3>
      </div>
      
      <button
        onClick={handleSubmit}
        disabled={isLoading}
        className="w-full bg-green-600 hover:bg-green-700 p-4 text-2xl font-bold rounded disabled:bg-gray-500"
      >
        {isLoading ? 'Mengirim...' : 'Kunci & Kirim Nilai'}
      </button>
    </div>
  );
}