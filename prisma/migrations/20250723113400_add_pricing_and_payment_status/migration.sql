-- CreateEnum
CREATE TYPE "PayStatus" AS ENUM ('Pending', 'Paid');

-- AlterTable
ALTER TABLE "Pickup" ADD COLUMN     "paymentStatus" "PayStatus" NOT NULL DEFAULT 'Pending',
ADD COLUMN     "price" DOUBLE PRECISION DEFAULT 0;
