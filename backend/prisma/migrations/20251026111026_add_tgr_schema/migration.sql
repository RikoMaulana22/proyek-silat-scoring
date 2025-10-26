-- AlterTable
ALTER TABLE "Match" ADD COLUMN     "finalScore" DOUBLE PRECISION,
ALTER COLUMN "athleteRedId" DROP NOT NULL;

-- CreateTable
CREATE TABLE "TgrScoreSheet" (
    "id" TEXT NOT NULL,
    "matchId" TEXT NOT NULL,
    "juriId" TEXT NOT NULL,
    "scoreKebenaran" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "scoreKekayaan" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "scoreStamina" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "scoreEkspresi" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "hukumanWaktu" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "hukumanGaris" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "hukumanLain" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "totalNilai" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "isSubmitted" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "TgrScoreSheet_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "TgrScoreSheet_matchId_juriId_key" ON "TgrScoreSheet"("matchId", "juriId");

-- AddForeignKey
ALTER TABLE "TgrScoreSheet" ADD CONSTRAINT "TgrScoreSheet_matchId_fkey" FOREIGN KEY ("matchId") REFERENCES "Match"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TgrScoreSheet" ADD CONSTRAINT "TgrScoreSheet_juriId_fkey" FOREIGN KEY ("juriId") REFERENCES "User"("id") ON DELETE NO ACTION ON UPDATE CASCADE;
