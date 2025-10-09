/*
  Warnings:

  - You are about to drop the column `wagesPerDay` on the `Employee` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Employee" DROP COLUMN "wagesPerDay";

-- AlterTable
ALTER TABLE "Invitation" ADD COLUMN     "wagesPerDay" DOUBLE PRECISION NOT NULL DEFAULT 0.0;
