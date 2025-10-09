/*
  Warnings:

  - You are about to drop the column `companyLogo` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `companyName` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `employeeId` on the `User` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[userId]` on the table `Employee` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `userId` to the `Employee` table without a default value. This is not possible if the table is not empty.
  - Added the required column `position` to the `Invitation` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "User" DROP CONSTRAINT "User_employeeId_fkey";

-- AlterTable
ALTER TABLE "Employee" ADD COLUMN     "userId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Invitation" ADD COLUMN     "position" TEXT NOT NULL,
ALTER COLUMN "balance" SET DEFAULT 0.0,
ALTER COLUMN "benefits" SET DEFAULT 'None',
ALTER COLUMN "companyLogo" DROP NOT NULL,
ALTER COLUMN "companyName" SET DEFAULT 'Unknown Company',
ALTER COLUMN "leaves" SET DEFAULT 0,
ALTER COLUMN "roleDesignation" SET DEFAULT 'Employee',
ALTER COLUMN "supervisorName" SET DEFAULT 'Unknown Supervisor',
ALTER COLUMN "wages" SET DEFAULT 0.0,
ALTER COLUMN "workPeriod" SET DEFAULT 'Not specified';

-- AlterTable
ALTER TABLE "User" DROP COLUMN "companyLogo",
DROP COLUMN "companyName",
DROP COLUMN "employeeId";

-- CreateTable
CREATE TABLE "Employer" (
    "id" TEXT NOT NULL,
    "companyName" TEXT NOT NULL,
    "companyLogo" TEXT,
    "userId" TEXT NOT NULL,

    CONSTRAINT "Employer_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Employer_userId_key" ON "Employer"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Employee_userId_key" ON "Employee"("userId");

-- AddForeignKey
ALTER TABLE "Employer" ADD CONSTRAINT "Employer_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Employee" ADD CONSTRAINT "Employee_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
