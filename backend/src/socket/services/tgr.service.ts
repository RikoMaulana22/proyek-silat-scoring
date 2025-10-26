// src/socket/services/tgr.service.ts
import prisma from '../../utils/db.js';

/**
 * Menghitung skor TGR final setelah semua juri submit.
 * Membuang 1 nilai tertinggi dan 1 nilai terendah.
 */
export async function calculateFinalTgrScore(matchId: string) {
  // 1. Dapatkan semua scoresheet untuk match ini
  const scoresheets = await prisma.tgrScoreSheet.findMany({
    where: { matchId, isSubmitted: true },
    select: { totalNilai: true }
  });

  if (scoresheets.length === 0) return 0;
  if (scoresheets.length <= 2) {
    // Jika juri hanya 1 atau 2, rata-rata saja
    const sum = scoresheets.reduce((acc, s) => acc + s.totalNilai, 0);
    return sum / scoresheets.length;
  }

  // 2. Ekstrak nilai dan urutkan
  const scores = scoresheets.map(s => s.totalNilai).sort((a, b) => a - b);
  
  // 3. Buang nilai tertinggi dan terendah
  // slice(1, -1) mengambil dari indeks 1 sampai 1 sebelum akhir
  const medianScores = scores.slice(1, -1);

  // 4. Hitung rata-rata dari nilai tengah
  const sum = medianScores.reduce((acc, s) => acc + s, 0);
  const finalScore = sum / medianScores.length;

  // 5. Simpan skor akhir ke match
  await prisma.match.update({
    where: { id: matchId },
    data: { 
      finalScore: finalScore,
      status: 'FINISHED'
    }
  });

  return finalScore;
}