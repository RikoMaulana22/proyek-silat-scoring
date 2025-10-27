// frontend/src/app/register-athlete/page.tsx
'use client';

import { useState, useEffect } from 'react';
import api from '@/lib/api'; // Gunakan instance axios yang sama

// Tipe data dari backend
interface Category {
    id: string;
    name: string;
    type: string;
}
interface Competition {
    id: string;
    name: string;
    categories: Category[];
}

const genderOptions = ['Putra', 'Putri', 'Campuran']; // Sesuaikan

export default function AthleteRegistrationPage() {
    const [competitions, setCompetitions] = useState<Competition[]>([]);
    const [selectedCompetitionId, setSelectedCompetitionId] = useState('');
    const [selectedCategoryId, setSelectedCategoryId] = useState('');
    const [name, setName] = useState('');
    const [kontingen, setKontingen] = useState('');
    const [gender, setGender] = useState(genderOptions[0]);

    const [isLoadingCompetitions, setIsLoadingCompetitions] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    // 1. Fetch daftar kompetisi saat halaman dimuat
    useEffect(() => {
        const fetchCompetitions = async () => {
            setIsLoadingCompetitions(true);
            try {
                // Kita butuh endpoint public untuk daftar kompetisi & kategorinya
                // Untuk sekarang, kita pakai endpoint admin (asumsi bisa diakses publik sementara)
                // Idealnya: Buat GET /api/public/competitions
                const { data } = await api.get('/api/competitions'); // Ganti ke public jika ada
                setCompetitions(data);
            } catch (err) {
                console.error("Gagal fetch kompetisi:", err);
                setError('Gagal memuat daftar kompetisi.');
            } finally {
                setIsLoadingCompetitions(false);
            }
        };
        fetchCompetitions();
    }, []);

    // 2. Filter kategori berdasarkan kompetisi yang dipilih
    const availableCategories = competitions.find(c => c.id === selectedCompetitionId)?.categories || [];
    // Reset category jika kompetisi berubah
    useEffect(() => {
        setSelectedCategoryId('');
    }, [selectedCompetitionId]);


    // 3. Handle submit form
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setIsSubmitting(true);

        if (!selectedCategoryId) {
            setError('Silakan pilih kategori pertandingan.');
            setIsSubmitting(false);
            return;
        }

        try {
            const response = await api.post('/api/public/register-athlete', { // Panggil endpoint publik baru
                name,
                kontingen,
                gender,
                categoryId: selectedCategoryId,
            });
            setSuccess(response.data.message || 'Pendaftaran berhasil!');
            // Reset form
            setName('');
            setKontingen('');
            setGender(genderOptions[0]);
            setSelectedCategoryId('');
            setSelectedCompetitionId('');
        } catch (err: any) {
            const message = err.response?.data?.message || 'Gagal mendaftar.';
            setError(message);
            console.error(err);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <main className="flex min-h-screen flex-col items-center p-6 md:p-12 lg:p-24 bg-gray-100">
            <div className="w-full max-w-2xl bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
                <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
                    Form Pendaftaran Atlet
                </h1>

                {error && <p className="bg-red-100 text-red-700 p-3 rounded mb-4 text-sm">{error}</p>}
                {success && <p className="bg-green-100 text-green-700 p-3 rounded mb-4 text-sm">{success}</p>}

                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Pilih Kompetisi */}
                    <div>
                        <label htmlFor="competition" className="block text-sm font-medium text-gray-700 mb-1">
                            Pilih Kompetisi
                        </label>
                        {isLoadingCompetitions ? (
                            <p className="text-sm text-gray-500">Memuat kompetisi...</p>
                        ) : (
                            <select
                                id="competition"
                                value={selectedCompetitionId}
                                onChange={(e) => setSelectedCompetitionId(e.target.value)}
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-black bg-white"
                                required
                            >
                                <option value="">-- Pilih Kompetisi --</option>
                                {competitions.map(comp => (
                                    <option key={comp.id} value={comp.id}>{comp.name}</option>
                                ))}
                            </select>
                        )}
                    </div>

                    {/* Pilih Kategori (muncul setelah kompetisi dipilih) */}
                    {selectedCompetitionId && (
                        <div>
                            <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
                                Pilih Kategori
                            </label>
                            <select
                                id="category"
                                value={selectedCategoryId}
                                onChange={(e) => setSelectedCategoryId(e.target.value)}
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-black bg-white"
                                required
                                disabled={availableCategories.length === 0}
                            >
                                <option value="">-- Pilih Kategori --</option>
                                {availableCategories.length === 0 && <option disabled>Tidak ada kategori di kompetisi ini</option>}
                                {availableCategories.map(cat => (
                                    <option key={cat.id} value={cat.id}>{cat.name} ({cat.type})</option>
                                ))}
                            </select>
                        </div>
                    )}

                    {/* Nama Atlet */}
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                            Nama Atlet / Tim (untuk Ganda/Regu)
                        </label>
                        <input
                            type="text"
                            id="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-black"
                            required
                        />
                    </div>

                    {/* Kontingen */}
                    <div>
                        <label htmlFor="kontingen" className="block text-sm font-medium text-gray-700 mb-1">
                            Kontingen / Asal Daerah
                        </label>
                        <input
                            type="text"
                            id="kontingen"
                            value={kontingen}
                            onChange={(e) => setKontingen(e.target.value)}
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-black"
                            required
                        />
                    </div>

                    {/* Gender */}
                    <div>
                        <label htmlFor="gender" className="block text-sm font-medium text-gray-700 mb-1">
                            Gender / Jenis
                        </label>
                        <select
                            id="gender"
                            value={gender}
                            onChange={(e) => setGender(e.target.value)}
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-black bg-white"
                            required
                        >
                            {genderOptions.map(option => <option key={option} value={option}>{option}</option>)}
                        </select>
                    </div>

                    {/* Tombol Submit */}
                    <div className="flex items-center justify-end pt-2">
                        <button
                            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline disabled:bg-gray-400"
                            type="submit"
                            disabled={isSubmitting || !selectedCategoryId} // Disable jika sedang submit atau kategori belum dipilih
                        >
                            {isSubmitting ? 'Mendaftar...' : 'Daftar Sekarang'}
                        </button>
                    </div>
                </form>
            </div>
        </main>
    );
}