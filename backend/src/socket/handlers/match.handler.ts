// src/socket/handlers/match.handler.ts
import type { Server, Socket } from 'socket.io';
import { getMatchState } from '../services/match.service.js';

export const registerMatchHandlers = (io: Server, socket: Socket) => {
  
  socket.on('join:match', async (matchId: string) => {
    try {
      socket.join(matchId);
      console.log(`Socket ${socket.id} joined match ${matchId}`);
      
      // Saat join, kirim state terbaru ke Juri/Dewan/Display yang baru join
      const currentState = await getMatchState(matchId);
      socket.emit('update:state', currentState);
      
    } catch (error) {
      console.error('Gagal join match:', error);
      socket.emit('error', 'Gagal bergabung ke pertandingan');
    }
  });
};