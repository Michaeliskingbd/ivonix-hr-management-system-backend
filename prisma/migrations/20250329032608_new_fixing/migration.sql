/*
  Warnings:

  - You are about to drop the column `employerId` on the `User` table. All the data in the column will be lost.
  - You are about to drop the `Employer` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "User" DROP CONSTRAINT "User_employer_fkey";

-- DropIndex
DROP INDEX "User_employeeId_key";

-- DropIndex
DROP INDEX "User_employerId_key";

-- AlterTable
ALTER TABLE "Employee" ADD COLUMN     "balance" DOUBLE PRECISION NOT NULL DEFAULT 0.0,
ADD COLUMN     "benefits" TEXT NOT NULL DEFAULT 'None',
ADD COLUMN     "companyName" TEXT NOT NULL DEFAULT 'Unknown Company',
ADD COLUMN     "leaves" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "roleDesignation" TEXT NOT NULL DEFAULT 'Employee',
ADD COLUMN     "supervisorName" TEXT NOT NULL DEFAULT 'Unknown Supervisor',
ADD COLUMN     "wages" DOUBLE PRECISION NOT NULL DEFAULT 0.0,
ADD COLUMN     "workPeriod" TEXT NOT NULL DEFAULT 'Not specified';

-- AlterTable
ALTER TABLE "User" DROP COLUMN "employerId",
ADD COLUMN     "companyLogo" TEXT,
ADD COLUMN     "companyName" TEXT;

-- DropTable
DROP TABLE "Employer";

-- RenameForeignKey
ALTER TABLE "User" RENAME CONSTRAINT "User_employee_fkey" TO "User_employeeId_fkey";
