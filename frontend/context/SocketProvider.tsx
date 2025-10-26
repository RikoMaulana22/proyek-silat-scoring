'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import { useAuth } from './AuthProvider'; // Asumsi dari Fase 3

const SocketContext = createContext<Socket | null>(null);

export const useSocket = () => {
  return useContext(SocketContext);
};

export const SocketProvider = ({ children }: { children: React.ReactNode }) => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const { user } = useAuth(); // Ambil user yang sedang login

  useEffect(() => {
    if (user) {
      // Hanya hubungkan jika user sudah login
      const newSocket = io(process.env.NEXT_PUBLIC_BACKEND_URL!, {
        // Kirim token untuk autentikasi socket
        auth: {
          token: document.cookie // Ambil token dari cookie (atau cara lain)
            .split('; ')
            .find(row => row.startsWith('token='))
            ?.split('=')[1],
        },
      });

      setSocket(newSocket);

      return () => {
        newSocket.disconnect();
      };
    }
  }, [user]); // Koneksi ulang jika user berubah

  return (
    <SocketContext.Provider value={socket}>{children}</SocketContext.Provider>
  );
};