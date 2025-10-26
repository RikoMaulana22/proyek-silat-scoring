// src/types/socket.types.ts

// DEFINISI MANUAL DARI ENUM PRISMA
export type ScoreType =
  | 'PUKULAN'
  | 'TENDANGAN'
  | 'BANTINGAN'
  | 'JATUHAN_SAH'
  | 'HUKUMAN';

export type PenaltyType =
  | 'TEGURAN_1'
  | 'TEGURAN_2'
  | 'PERINGATAN_1'
  | 'PERINGATAN_2'
  | 'PERINGATAN_3'
  | 'DISKUALIFIKASI';

// Tipe data yang dikirim dari Juri
export interface ScorePointPayload {
  matchId: string;
  juriId: string;
  athleteId: string; // "blue" atau "red"
  value: 1 | 2 | 3;
  scoreType: ScoreType;
}

// Tipe data yang dikirim dari Dewan (Penalti)
export interface PenaltyPayload {
  matchId: string;
  athleteId: string; // "blue" atau "red"
  penaltyType: PenaltyType;
}

// Tipe data yang dikirim dari Dewan (Timer)
export interface TimerControlPayload {
  matchId: string;
  action: 'start' | 'stop' | 'reset';
  round?: number; // Opsional, untuk set babak
}

// Tipe data LENGKAP Tanding
export interface MatchState {
  matchId: string;
  round: number;
  timer: number; // sisa waktu dalam detik
  isRunning: boolean;
  blueScore: number;
  redScore: number;
  bluePenalties: PenaltyType[];
  redPenalties: PenaltyType[];
}

// --- TAMBAHKAN INTERFACE INI ---
// Tipe data untuk scoresheet TGR yang dikirim ke frontend
export interface TgrScoreSheetData {
  id: string;
  matchId: string;
  juriId: string;
  scoreKebenaran: number;
  scoreKekayaan: number;
  scoreStamina: number;
  scoreEkspresi: number;
  hukumanWaktu: number;
  hukumanGaris: number;
  hukumanLain: number;
  totalNilai: number;
  isSubmitted: boolean;
}
// ---------------------------------