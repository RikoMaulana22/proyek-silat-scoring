// src/socket/index.ts
import { Server, Socket } from 'socket.io';
import type { Server as HttpServer } from 'http';
import { registerMatchHandlers } from './handlers/match.handler.js';
import { registerScoringHandlers } from './handlers/scoring.handler.js';
import { registerTimerHandlers } from './handlers/timer.handler.js';
import { verifyToken } from '../utils/jwt.js'; // Asumsi Anda punya JWT helper

export function initSocketServer(httpServer: HttpServer) {
    const io = new Server(httpServer, {
        cors: {
            origin: 'http://localhost:3000',
            credentials: true,
        },
    });

    // Middleware Autentikasi Socket (Opsional tapi Sangat Direkomendasikan)
    // Ini memvalidasi user (Juri/Dewan) saat mereka terhubung
    io.use((socket, next) => {
        const token = socket.handshake.auth.token; // Ambil token dari frontend
        if (!token) {
            return next(new Error('Authentication error: No token'));
        }
        const user = verifyToken(token);
        if (!user) {
            return next(new Error('Authentication error: Invalid token'));
        }
        // @ts-ignore
        socket.user = user; // Lampirkan data user ke socket
        next();
    });

    // Handler utama saat klien terhubung
    const onConnection = (socket: Socket) => {
        console.log(`Socket connected: ${socket.id}`);

        // @ts-ignore (user dilampirkan dari middleware)
        console.log(`User ${socket.user.username} authenticated.`);

        // Daftarkan semua handler untuk socket ini
        registerMatchHandlers(io, socket);
        registerScoringHandlers(io, socket);
        registerTimerHandlers(io, socket);

        socket.on('disconnect', () => {
            console.log(`Socket disconnected: ${socket.id}`);
        });
    };

    io.on('connection', onConnection);

    return io;
}