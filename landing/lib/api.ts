// landing/lib/api.ts
import axios from 'axios';

// Pastikan URL backend benar (mungkin perlu .env.local di folder landing)
const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8080',
  withCredentials: true, // Mungkin tidak perlu untuk landing page, tapi tidak masalah
});

export default api;