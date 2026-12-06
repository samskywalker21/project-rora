/*
  Warnings:

  - The `reason` column on the `specimens` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `history` column on the `specimens` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- CreateEnum
CREATE TYPE "SpecimenReason" AS ENUM ('B', 'M', 'PT1', 'PT2', 'D');

-- CreateEnum
CREATE TYPE "SpecimenHistory" AS ENUM ('N', 'R');

-- AlterTable
ALTER TABLE "specimens" DROP COLUMN "reason",
ADD COLUMN     "reason" "SpecimenReason",
DROP COLUMN "history",
ADD COLUMN     "history" "SpecimenHistory";
