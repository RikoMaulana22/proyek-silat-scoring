// src/socket/handlers/timer.handler.ts
import type { Server, Socket } from 'socket.io';
import type { TimerControlPayload } from '../../types/socket.types.js';
import { getMatchState, updateMatchState } from '../services/match.service.js';

// Cache untuk menyimpan interval timer
const timerIntervals = new Map<string, NodeJS.Timeout>();

export const registerTimerHandlers = (io: Server, socket: Socket) => {
  
  socket.on('timer:control', async (payload: TimerControlPayload) => {
    // @ts-ignore (user ada di socket)
    if (socket.user.role !== 'DEWAN') return;

    const { matchId, action } = payload;
    const state = await getMatchState(matchId);

    if (action === 'start') {
      if (state.isRunning) return; // Sudah berjalan
      
      state.isRunning = true;
      const intervalId = setInterval(async () => {
        const currentState = await getMatchState(matchId);
        if (currentState.timer > 0) {
          currentState.timer -= 1;
          const newState = updateMatchState(matchId, currentState);
          io.to(matchId).emit('update:state', newState); // Broadcast sisa waktu
        } else {
          // Waktu habis
          clearInterval(timerIntervals.get(matchId)!);
          timerIntervals.delete(matchId);
          currentState.isRunning = false;
          const newState = updateMatchState(matchId, currentState);
          io.to(matchId).emit('update:state', newState); // Broadcast state berhenti
        }
      }, 1000);
      timerIntervals.set(matchId, intervalId);
    }

    if (action === 'stop') {
      if (!state.isRunning) return; // Sudah berhenti
      clearInterval(timerIntervals.get(matchId)!);
      timerIntervals.delete(matchId);
      state.isRunning = false;
      const newState = updateMatchState(matchId, state);
      io.to(matchId).emit('update:state', newState);
    }

    if (action === 'reset') {
      clearInterval(timerIntervals.get(matchId)!);
      timerIntervals.delete(matchId);
      state.isRunning = false;
      state.timer = 120; // Reset ke 2 menit
      if (payload.round) state.round = payload.round; // Set babak baru
      
      const newState = updateMatchState(matchId, state);
      io.to(matchId).emit('update:state', newState);
    }
  });
};