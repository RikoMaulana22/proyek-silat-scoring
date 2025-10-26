// src/api/controllers/tgr.controller.ts
import type { Request, Response } from 'express';
import type { Server } from 'socket.io'; // <-- PERBAIKAN 1: Hapus 'S' ekstra
import prisma from '../../utils/db.js';
import { calculateFinalTgrScore } from '../../socket/services/tgr.service.js';

// POST /api/score/tgr/:matchId
export const submitTgrScore = async (req: Request, res: Response) => {
  try {
    const { matchId } = req.params;

    // --- PERBAIKAN 2: TAMBAHKAN GUARD CLAUSE ---
    // Pengecekan ini memastikan 'matchId' adalah string, bukan undefined
    if (!matchId) {
      return res.status(400).json({ message: 'Match ID diperlukan' });
    }
    
    // @ts-ignore (kita percaya middleware 'protect' sudah melampirkan user)
    if (!req.user || !req.user.id) {
      return res.status(401).json({ message: 'Juri tidak terautentikasi' });
    }
    // @ts-ignore
    const juriId = req.user.id;

    const { scores, hukuman } = req.body;
    // Pengecekan payload dasar
    if (!scores || !hukuman) {
      return res.status(400).json({ message: 'Payload skor atau hukuman tidak lengkap' });
    }
    // --- AKHIR PERBAIKAN 2 ---


    // Hitung total nilai dari juri ini
    const totalScoreKriteria = (scores.scoreKebenaran + scores.scoreKekayaan + scores.scoreStamina + scores.scoreEkspresi) / 4;
    const totalHukuman = hukuman.hukumanWaktu + hukuman.hukumanGaris + hukuman.hukumanLain;
    const totalNilai = totalScoreKriteria - totalHukuman;

    // 1. Simpan (atau update) scoresheet juri ini
    // Error 'tgrScoreSheet' tidak ada akan hilang setelah 'prisma generate'
    await prisma.tgrScoreSheet.upsert({
      where: { matchId_juriId: { matchId, juriId } }, // 'matchId' sekarang dijamin string
      update: {
        ...scores,
        ...hukuman,
        totalNilai,
        isSubmitted: true,
      },
      create: {
        matchId, // 'matchId' sekarang dijamin string
        juriId,
        ...scores,
        ...hukuman,
        totalNilai,
        isSubmitted: true,
      }
    });

    // 2. Beri tahu papan skor bahwa juri ini sudah submit
    const io = req.app.get('io') as Server;
    io.to(matchId).emit('tgr:judge-submitted', { juriId }); // 'matchId' sekarang dijamin string
    
    // 3. Cek apakah semua juri sudah submit
    const totalJuri = await prisma.juriOnMatch.count({ where: { matchId } }); // 'matchId' sekarang dijamin string
    const submittedCount = await prisma.tgrScoreSheet.count({ 
      where: { matchId, isSubmitted: true } // 'matchId' sekarang dijamin string
    });

    if (totalJuri === submittedCount && totalJuri > 0) { // Tambahkan cek > 0
      // 4. Jika ya, hitung skor akhir
      const finalScore = await calculateFinalTgrScore(matchId); // 'matchId' sekarang dijamin string
      
      // 5. Broadcast skor akhir ke semua orang
      io.to(matchId).emit('tgr:final-score', { matchId, finalScore });
      
      // Ambil semua data scoresheet untuk ditampilkan di display
      const allScores = await prisma.tgrScoreSheet.findMany({ where: { matchId }}); // 'matchId' sekarang dijamin string
      io.to(matchId).emit('tgr:all-scores', allScores);
    }

    res.status(200).json({ message: 'Skor berhasil disubmit' });

  } catch (error) {
    console.error("Error submitting TGR score:", error);
    res.status(500).json({ message: 'Gagal submit skor', error });
  }
};