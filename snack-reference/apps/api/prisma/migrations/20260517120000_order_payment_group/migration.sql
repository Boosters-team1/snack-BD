-- AlterTable
ALTER TABLE "Order" ADD COLUMN "paymentGroupId" TEXT;

-- CreateIndex
CREATE INDEX "Order_paymentGroupId_idx" ON "Order"("paymentGroupId");
