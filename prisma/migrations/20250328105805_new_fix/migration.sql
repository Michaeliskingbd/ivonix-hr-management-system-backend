/*
  Warnings:

  - Added the required column `balance` to the `Invitation` table without a default value. This is not possible if the table is not empty.
  - Added the required column `benefits` to the `Invitation` table without a default value. This is not possible if the table is not empty.
  - Added the required column `companyLogo` to the `Invitation` table without a default value. This is not possible if the table is not empty.
  - Added the required column `companyName` to the `Invitation` table without a default value. This is not possible if the table is not empty.
  - Added the required column `leaves` to the `Invitation` table without a default value. This is not possible if the table is not empty.
  - Added the required column `roleDesignation` to the `Invitation` table without a default value. This is not possible if the table is not empty.
  - Added the required column `supervisorName` to the `Invitation` table without a default value. This is not possible if the table is not empty.
  - Added the required column `wages` to the `Invitation` table without a default value. This is not possible if the table is not empty.
  - Added the required column `workPeriod` to the `Invitation` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Invitation" DROP CONSTRAINT "Invitation_employerId_fkey";

-- AlterTable
ALTER TABLE "Invitation" ADD COLUMN     "balance" DOUBLE PRECISION NOT NULL,
ADD COLUMN     "benefits" TEXT NOT NULL,
ADD COLUMN     "companyLogo" TEXT NOT NULL,
ADD COLUMN     "companyName" TEXT NOT NULL,
ADD COLUMN     "leaves" INTEGER NOT NULL,
ADD COLUMN     "roleDesignation" TEXT NOT NULL,
ADD COLUMN     "supervisorName" TEXT NOT NULL,
ADD COLUMN     "wages" DOUBLE PRECISION NOT NULL,
ADD COLUMN     "workPeriod" TEXT NOT NULL,
ALTER COLUMN "expiresAt" SET DEFAULT CURRENT_TIMESTAMP;

-- AddForeignKey
ALTER TABLE "Invitation" ADD CONSTRAINT "Invitation_employerId_fkey" FOREIGN KEY ("employerId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
