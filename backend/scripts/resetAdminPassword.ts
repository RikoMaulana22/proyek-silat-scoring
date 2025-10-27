// backend/scripts/resetAdminPassword.ts
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
    // --- GANTI DETAIL DI BAWAH INI ---
    const usernameToUpdate = "admin"; // Ganti dengan username yang mau direset
    const newPassword = "admin123"; // Atur password baru yang Anda inginkan
    // ------------------------------------

    console.log(`Mereset password untuk pengguna: ${usernameToUpdate}...`);

    // Hash password baru
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update pengguna di database
    try {
        const updatedUser = await prisma.user.update({
            where: {
                username: usernameToUpdate,
            },
            data: {
                password: hashedPassword,
            },
        });

        console.log(`\n[SUCCESS] Password untuk pengguna '${updatedUser.username}' telah berhasil direset.`);
        console.log(`--> Anda sekarang bisa login dengan password: ${newPassword}`);

    } catch (error: any) {
        // Tangani jika user tidak ditemukan
        if (error.code === 'P2025') { // Kode error Prisma untuk record not found on update
            console.error(`\n[ERROR] Pengguna dengan username '${usernameToUpdate}' tidak ditemukan di database.`);
        } else {
            console.error('\n[ERROR] Gagal mengupdate password:', error);
        }
        exit(1); // <-- GANTI process.exit(1) MENJADI exit(1)
    }
}

main()
    .catch((e) => {
        console.error('Error tidak terduga:', e);
        exit(1); // <-- GANTI process.exit(1) MENJADI exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect();
    });

function exit(arg0: number) {
    throw new Error('Function not implemented.');
}
