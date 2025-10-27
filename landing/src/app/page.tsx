'use client';

import React, { useState, useEffect } from 'react';
import api from '@/lib/api'; // Gunakan helper API

// Definisikan tipe data sesuai struktur dari backend
interface LandingContentSection {
  id: string;
  sectionKey: string;
  title?: string | null;
  subtitle?: string | null;
  description?: string | null;
  imageUrl?: string | null;
  ctaText?: string | null;
  ctaLink?: string | null;
  email?: string | null; 
  phone?: string | null;
}

interface LandingFeatureData {
    id: string;
    icon?: string | null;
    title: string;
    description: string;
    order: number;
}

interface LandingPageData {
  hero?: LandingContentSection;
  solution?: LandingContentSection; // Misal, section masalah/solusi
  features?: LandingFeatureData[];
  contact_info?: LandingContentSection; // Misal, info kontak
  // Tambahkan section lain jika ada
  [key: string]: any; // Untuk sectionKey lainnya
}

export default function LandingPage() {
  const [content, setContent] = useState<LandingPageData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // State Form Kontak (sama seperti sebelumnya)
  const [formData, setFormData] = useState({ /* ... */ });
  const [formStatus, setFormStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [formError, setFormError] = useState('');

  // Fetch data saat komponen dimuat
  useEffect(() => {
    const fetchContent = async () => {
      setLoading(true);
      setError('');
      try {
        const { data } = await api.get('/api/landing/content');
        setContent(data);
      } catch (err) {
        console.error('Failed to fetch landing content:', err);
        setError('Gagal memuat konten halaman.');
      } finally {
        setLoading(false);
      }
    };
    fetchContent();
  }, []);

  // Handler Form Kontak (modifikasi untuk menggunakan API)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('loading');
    setFormError('');
    try {
      // Kirim data ke backend '/api/landing/inquiries'
      await api.post('/api/landing/inquiries', formData);
      setFormStatus('success');
      setFormData({ name: '', email: '', phone: '', eventName: '', eventDate: '', message: '' });
    } catch (error) {
      console.error('Failed to submit form:', error);
      setFormStatus('error');
      setFormError('Gagal mengirim pesan. Silakan coba lagi.');
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Tampilkan loading atau error jika perlu
  if (loading) {
    return <div className="flex min-h-screen items-center justify-center text-white bg-gray-900">Memuat Konten...</div>;
  }
  if (error) {
    return <div className="flex min-h-screen items-center justify-center text-red-500 bg-gray-900">{error}</div>;
  }
  if (!content) {
     return <div className="flex min-h-screen items-center justify-center text-gray-400 bg-gray-900">Konten tidak tersedia.</div>;
  }

  // Render halaman dengan data dinamis
  return (
    <div className="bg-gray-900 text-white min-h-screen font-sans">
      {/* Navbar */}
      <nav className="bg-gray-800 p-4 fixed w-full z-10 top-0 shadow-md">
        {/* ... (Navbar tetap sama) ... */}
      </nav>

      {/* Hero Section - DINAMIS */}
      <section className="h-screen flex items-center justify-center text-center bg-gradient-to-b from-gray-800 to-gray-900 pt-16">
        <div className="max-w-4xl px-4">
          {content.hero?.title && (
            <h1 className="text-5xl md:text-6xl font-extrabold mb-4 leading-tight">
              {content.hero.title}
            </h1>
          )}
          {content.hero?.subtitle && (
            <p className="text-xl md:text-2xl text-gray-300 mb-8">
              {content.hero.subtitle}
            </p>
          )}
          {content.hero?.description && (
             <p className="text-lg text-gray-400 mb-8">{content.hero.description}</p> 
          )}
          <div className="space-x-4">
            <a href={content.hero?.ctaLink || '#fitur'} className="...">
              {content.hero?.ctaText || 'Pelajari Lebih Lanjut'}
            </a>
            <a href="#kontak" className="...">
              Hubungi Kami
            </a>
          </div>
        </div>
      </section>

      {/* Masalah & Solusi - Bisa dibuat dinamis juga jika perlu */}
      <section className="py-20 bg-gray-900">
        {/* ... (Isi statis atau ambil dari content.problem_solution jika dibuat) ... */}
      </section>

      {/* Fitur Utama - DINAMIS */}
      <section id="fitur" className="py-20 bg-gray-800">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">
            {content.features_section?.title || 'Fitur Unggulan Sistem SportivoID'}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {content.features?.map((feature) => (
              <div key={feature.id} className="bg-gray-700 p-6 rounded-lg shadow-lg hover:shadow-teal-500/30 transition duration-300">
                {/* Tampilkan ikon jika ada */}
                <h3 className="text-xl font-semibold mb-3 text-teal-400">{feature.title}</h3>
                <p className="text-gray-300">{feature.description}</p>
              </div>
            ))}
            {!content.features || content.features.length === 0 && <p>Fitur belum ditambahkan.</p>}
          </div>
        </div>
      </section>

      {/* Visual - DINAMIS (jika URL gambar ada di DB) */}
       <section className="py-20 bg-gray-900 text-center">
         <h2 className="text-4xl font-bold mb-8">
             {content.visual_section?.title || 'Lihat Sistem Kami Beraksi'}
         </h2>
         <div className="container mx-auto px-4">
             {content.visual_section?.imageUrl ? (
                <img src={content.visual_section.imageUrl} alt="Demo Aplikasi" className="rounded-lg shadow-lg mx-auto" />
             ) : (
                 <div className="bg-gray-700 h-96 rounded-lg flex items-center justify-center text-gray-400">
                     [Placeholder untuk Screenshot/Video Demo Aplikasi]
                 </div>
             )}
         </div>
      </section>

      {/* Kontak / Booking - DINAMIS (Konten teks) + Form Statis */}
      <section id="kontak" className="py-20 bg-gray-800">
        <div className="container mx-auto px-4 max-w-2xl">
          <h2 className="text-4xl font-bold text-center mb-8">
            {content.contact_section?.title || 'Tertarik Menggunakan SportivoID?'}
          </h2>
          {content.contact_section?.description && (
            <p className="text-lg text-gray-300 text-center mb-8">
              {content.contact_section.description}
            </p>
          )}

          {/* Formulir Kontak (Logika submit sudah diupdate) */}
          <form onSubmit={handleSubmit} className="bg-gray-700 p-8 rounded-lg shadow-xl">
             {/* ... (Kode form tetap sama, tapi pastikan name input cocok dengan state formData) ... */}
               {formStatus === 'success' && ( <div className="...">Pesan terkirim!</div> )}
               {formStatus === 'error' && ( <div className="..."> {formError || 'Gagal mengirim.'} </div> )}
              {/* ... Input fields ... */}
               <button type="submit" disabled={formStatus === 'loading'} className="...">
                 {formStatus === 'loading' ? 'Mengirim...' : 'Kirim Permintaan'}
               </button>
          </form>

          {/* Info Kontak Alternatif - DINAMIS */}
          <div className="text-center mt-8 text-gray-400">
            <p>Atau hubungi kami langsung:</p>
            {content.contact_info?.email && (
              <p>Email: <a href={`mailto:${content.contact_info.email}`} className="text-teal-400 hover:underline">{content.contact_info.email}</a></p>
            )}
             {content.contact_info?.phone && (
              <p>Telepon/WA: {content.contact_info.phone}</p>
             )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 py-6 text-center text-gray-500">
        {/* ... (Footer tetap sama) ... */}
      </footer>
    </div>
  );
}