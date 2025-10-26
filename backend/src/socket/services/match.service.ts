// src/socket/services/match.service.ts
import type { MatchState, PenaltyPayload } from '../../types/socket.types.js';
import prisma from '../../utils/db.js';

// Cache untuk menyimpan state semua match yang aktif
// Kunci: matchId, Value: MatchState
const matchStateCache = new Map<string, MatchState>();

// Cache untuk menyimpan vote juri
// Kunci: 'matchId:juriId:athleteId:value'
// Value: timestamp
const voteCache = new Map<string, number>();

const VOTE_TIMEOUT_MS = 1500; // 1.5 detik
const JURI_MAJORITY = 3; // 3 dari 5 juri

// Fungsi untuk mendapatkan state match (dari cache atau DB)
export async function getMatchState(matchId: string): Promise<MatchState> {
  if (matchStateCache.has(matchId)) {
    return matchStateCache.get(matchId)!;
  }
  
  // Jika tidak ada di cache, buat state baru (misal dari DB)
  // TODO: Ambil data dari DB untuk resume
  const newMatchState: MatchState = {
    matchId,
    round: 1,
    timer: 120, // 2 menit
    isRunning: false,
    blueScore: 0,
    redScore: 0,
    bluePenalties: [],
    redPenalties: [],
  };
  matchStateCache.set(matchId, newMatchState);
  return newMatchState;
}

// Fungsi untuk menyimpan state
export function updateMatchState(matchId: string, newState: Partial<MatchState>) {
  const currentState = matchStateCache.get(matchId) || {} as MatchState;
  const updatedState = { ...currentState, ...newState };
  matchStateCache.set(matchId, updatedState);
  return updatedState;
}

// LOGIKA KONSENSUS JURI
export async function processJuriVote(
  matchId: string,
  juriId: string,
  athleteId: "blue" | "red",
  value: 1 | 2 | 3
): Promise<MatchState | null> {
  const voteKey = `${matchId}:${juriId}:${athleteId}:${value}`;
  const now = Date.now();

  // 1. Simpan vote juri
  voteCache.set(voteKey, now);

  // Set vote untuk kedaluwarsa
  setTimeout(() => {
    voteCache.delete(voteKey);
  }, VOTE_TIMEOUT_MS);

  // 2. Periksa konsensus
  const consensusVoteKey = `${matchId}:${athleteId}:${value}`;
  let validJuriVotes = 0;
  
  voteCache.forEach((timestamp, key) => {
    if (key.startsWith(consensusVoteKey) && (now - timestamp) <= VOTE_TIMEOUT_MS) {
      validJuriVotes++;
    }
  });

  // 3. Jika mayoritas tercapai
  if (validJuriVotes >= JURI_MAJORITY) {
    console.log(`KONSENSUS TERCAPAI: ${consensusVoteKey}`);
    
    // Hapus semua vote yg berkontribusi (mencegah double-scoring)
    voteCache.forEach((timestamp, key) => {
      if (key.startsWith(consensusVoteKey)) {
        voteCache.delete(key);
      }
    });

    // 4. Update Database
    // TODO: Dapatkan athleteId (bukan "blue"/"red") dari state
    // await prisma.scoreLog.create({ ... });

    // 5. Update State
    const state = await getMatchState(matchId);
    if (athleteId === 'blue') {
      state.blueScore += value;
    } else {
      state.redScore += value;
    }
    const newState = updateMatchState(matchId, state);
    return newState; // Kembalikan state baru untuk di-broadcast
  }

  return null; // Belum ada konsensus
}

// LOGIKA PENALTI (dari Dewan)
export async function processPenalty(payload: PenaltyPayload): Promise<MatchState> {
  const { matchId, athleteId, penaltyType } = payload;
  const state = await getMatchState(matchId);

  // Aturan poin penalti (bisa disesuaikan)
  let scoreChange = 0;
  if (penaltyType === 'TEGURAN_1') scoreChange = -1;
  if (penaltyType === 'TEGURAN_2') scoreChange = -2;
  if (penaltyType === 'PERINGATAN_1') scoreChange = -5;
  // dst...

  if (athleteId === 'blue') {
    state.bluePenalties.push(penaltyType);
    state.blueScore += scoreChange; // Kurangi skor atlet yg melanggar
  } else {
    state.redPenalties.push(penaltyType);
    state.redScore += scoreChange; // Kurangi skor atlet yg melanggar
  }

  // TODO: Simpan ke DB (ScoreLog)

  const newState = updateMatchState(matchId, state);
  return newState;
}