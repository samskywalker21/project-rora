/*
  Warnings:

  - The `status` column on the `specimens` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- CreateEnum
CREATE TYPE "SpecimenStatus" AS ENUM ('A', 'R', 'O');

-- AlterTable
ALTER TABLE "specimens" DROP COLUMN "status",
ADD COLUMN     "status" "SpecimenStatus";
