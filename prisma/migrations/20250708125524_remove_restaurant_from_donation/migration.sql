/*
  Warnings:

  - You are about to drop the column `expiresAt` on the `Donation` table. All the data in the column will be lost.
  - You are about to drop the column `imageUrl` on the `Donation` table. All the data in the column will be lost.
  - Added the required column `description` to the `Donation` table without a default value. This is not possible if the table is not empty.
  - Added the required column `expiryDate` to the `Donation` table without a default value. This is not possible if the table is not empty.
  - Added the required column `image` to the `Donation` table without a default value. This is not possible if the table is not empty.
  - Added the required column `itemSize` to the `Donation` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Donation" DROP COLUMN "expiresAt",
DROP COLUMN "imageUrl",
ADD COLUMN     "description" TEXT NOT NULL,
ADD COLUMN     "expiryDate" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "image" TEXT NOT NULL,
ADD COLUMN     "itemSize" TEXT NOT NULL;
