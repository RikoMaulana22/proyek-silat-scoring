// src/api/controllers/landing.controller.ts
import type { Request, Response } from 'express';
import prisma from '../../utils/db.js';

// GET /api/landing/content
export const getLandingContent = async (req: Request, res: Response) => {
  try {
    const sections = await prisma.landingContent.findMany();
    const features = await prisma.landingFeature.findMany({
      orderBy: { order: 'asc' },
    });

    // Struktur data agar mudah diakses frontend
    const content: { [key: string]: any } = {};
    sections.forEach(section => {
      content[section.sectionKey] = section;
    });

    content.features = features; // Tambahkan fitur ke data

    res.status(200).json(content);
  } catch (error) {
    res.status(500).json({ message: 'Gagal mengambil konten landing page', error });
  }
};

// POST /api/inquiries (Jika belum ada)
export const createInquiry = async (req: Request, res: Response) => {
    try {
        const { name, email, phone, eventName, eventDate, message } = req.body;
        const inquiry = await prisma.inquiry.create({
            data: {
                name,
                email,
                phone,
                eventName,
                eventDate: eventDate ? new Date(eventDate) : null,
                message,
            },
        });
        // Opsional: Kirim notifikasi email ke admin di sini
        res.status(201).json({ message: 'Pesan berhasil dikirim', inquiryId: inquiry.id });
    } catch (error) {
        console.error("Error creating inquiry:", error);
        res.status(500).json({ message: 'Gagal mengirim pesan', error });
    }
};