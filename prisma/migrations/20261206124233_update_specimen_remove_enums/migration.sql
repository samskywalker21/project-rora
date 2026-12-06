/*
  Warnings:

  - The `reason` column on the `specimens` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `history` column on the `specimens` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `status` column on the `specimens` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "specimens" DROP COLUMN "reason",
ADD COLUMN     "reason" TEXT,
DROP COLUMN "history",
ADD COLUMN     "history" TEXT,
DROP COLUMN "status",
ADD COLUMN     "status" TEXT;

-- DropEnum
DROP TYPE "SpecimenHistory";

-- DropEnum
DROP TYPE "SpecimenReason";

-- DropEnum
DROP TYPE "SpecimenStatus";
