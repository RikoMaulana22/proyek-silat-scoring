-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('ADMIN', 'JURI', 'DEWAN', 'OPERATOR');

-- CreateEnum
CREATE TYPE "MatchType" AS ENUM ('TANDING', 'TUNGGAL', 'GANDA', 'REGU');

-- CreateEnum
CREATE TYPE "MatchStatus" AS ENUM ('PENDING', 'ONGOING', 'FINISHED', 'DISQUALIFIED');

-- CreateEnum
CREATE TYPE "ScoreType" AS ENUM ('PUKULAN', 'TENDANGAN', 'BANTINGAN', 'JATUHAN_SAH', 'HUKUMAN');

-- CreateEnum
CREATE TYPE "PenaltyType" AS ENUM ('TEGURAN_1', 'TEGURAN_2', 'PERINGATAN_1', 'PERINGATAN_2', 'PERINGATAN_3', 'DISKUALIFIKASI');

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "username" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "role" "UserRole" NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Competition" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "dateStart" TIMESTAMP(3) NOT NULL,
    "dateEnd" TIMESTAMP(3) NOT NULL,
    "location" TEXT,

    CONSTRAINT "Competition_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Category" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "type" "MatchType" NOT NULL,
    "competitionId" TEXT NOT NULL,

    CONSTRAINT "Category_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Athlete" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "kontingen" TEXT NOT NULL,
    "gender" TEXT NOT NULL,
    "categoryId" TEXT NOT NULL,

    CONSTRAINT "Athlete_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Match" (
    "id" TEXT NOT NULL,
    "categoryId" TEXT NOT NULL,
    "gelanggang" INTEGER NOT NULL,
    "matchNumber" INTEGER NOT NULL,
    "round" INTEGER NOT NULL DEFAULT 1,
    "status" "MatchStatus" NOT NULL DEFAULT 'PENDING',
    "athleteBlueId" TEXT NOT NULL,
    "athleteRedId" TEXT NOT NULL,
    "winnerId" TEXT,

    CONSTRAINT "Match_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "JuriOnMatch" (
    "id" TEXT NOT NULL,
    "matchId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "juriNumber" INTEGER NOT NULL,

    CONSTRAINT "JuriOnMatch_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ScoreLog" (
    "id" TEXT NOT NULL,
    "matchId" TEXT NOT NULL,
    "juriId" TEXT NOT NULL,
    "athleteId" TEXT NOT NULL,
    "scoreType" "ScoreType" NOT NULL,
    "value" INTEGER NOT NULL,
    "penalty" "PenaltyType",
    "round" INTEGER NOT NULL,
    "timestamp" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ScoreLog_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_username_key" ON "User"("username");

-- CreateIndex
CREATE UNIQUE INDEX "JuriOnMatch_matchId_userId_key" ON "JuriOnMatch"("matchId", "userId");

-- CreateIndex
CREATE UNIQUE INDEX "JuriOnMatch_matchId_juriNumber_key" ON "JuriOnMatch"("matchId", "juriNumber");

-- AddForeignKey
ALTER TABLE "Category" ADD CONSTRAINT "Category_competitionId_fkey" FOREIGN KEY ("competitionId") REFERENCES "Competition"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Athlete" ADD CONSTRAINT "Athlete_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "Category"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Match" ADD CONSTRAINT "Match_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "Category"("id") ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Match" ADD CONSTRAINT "Match_athleteBlueId_fkey" FOREIGN KEY ("athleteBlueId") REFERENCES "Athlete"("id") ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Match" ADD CONSTRAINT "Match_athleteRedId_fkey" FOREIGN KEY ("athleteRedId") REFERENCES "Athlete"("id") ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JuriOnMatch" ADD CONSTRAINT "JuriOnMatch_matchId_fkey" FOREIGN KEY ("matchId") REFERENCES "Match"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JuriOnMatch" ADD CONSTRAINT "JuriOnMatch_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ScoreLog" ADD CONSTRAINT "ScoreLog_matchId_fkey" FOREIGN KEY ("matchId") REFERENCES "Match"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ScoreLog" ADD CONSTRAINT "ScoreLog_athleteId_fkey" FOREIGN KEY ("athleteId") REFERENCES "Athlete"("id") ON DELETE NO ACTION ON UPDATE CASCADE;
