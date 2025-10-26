// src/socket/handlers/scoring.handler.ts
import type { Server, Socket } from 'socket.io';
import type { ScorePointPayload, PenaltyPayload } from '../../types/socket.types.js';
import { processJuriVote, processPenalty } from '../services/match.service.js';

export const registerScoringHandlers = (io: Server, socket: Socket) => {
  
  // Event dari Juri
  socket.on('score:point', async (payload: ScorePointPayload) => {
    try {
      // @ts-ignore (user ada di socket)
      if (socket.user.role !== 'JURI') return; 
      
      const newState = await processJuriVote(
        payload.matchId,
        payload.juriId,
        payload.athleteId as 'blue' | 'red',
        payload.value
      );

      // Jika ada state baru (konsensus tercapai), broadcast ke semua di room
      if (newState) {
        io.to(payload.matchId).emit('update:state', newState);
      }
    } catch (error) {
      console.error('Error processing vote:', error);
    }
  });

  // Event dari Dewan
  socket.on('penalty:add', async (payload: PenaltyPayload) => {
    try {
      // @ts-ignore (user ada di socket)
      if (socket.user.role !== 'DEWAN') return;

      const newState = await processPenalty(payload);
      // Langsung broadcast state baru
      io.to(payload.matchId).emit('update:state', newState);

    } catch (error) {
      console.error('Error processing penalty:', error);
    }
  });
};