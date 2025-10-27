'use client';
import { useEffect, useState } from 'react';
import axios from 'axios';
// Hapus: import { io } from 'socket.io-client';

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8080';
// Hapus: const socket = io(BACKEND_URL);

export default function Home() {
  const [apiStatus, setApiStatus] = useState('Checking API...');
  // Hapus: const [socketStatus, setSocketStatus] = useState('Connecting Socket...');

  useEffect(() => {
    // Test API
    axios.get(`${BACKEND_URL}/api/test`)
      .then(res => setApiStatus(`API OK: ${res.data.message}`))
      .catch(() => setApiStatus('API Error'));

    // Hapus bagian Test Socket
    // socket.on('connect', () => setSocketStatus('Socket Connected!'));
    // socket.on('disconnect', () => setSocketStatus('Socket Disconnected'));

    // Hapus return () => { socket.disconnect(); };
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center p-24">
      <h1 className="text-4xl font-bold">Sistem Penilaian Silat</h1>
      <p className="mt-4 text-lg">{apiStatus}</p>
      {/* Hapus: <p className="text-lg">{socketStatus}</p> */}
      <p className="mt-4 text-sm text-gray-500">(Koneksi socket akan aktif setelah login)</p>
    </main>
  );
}