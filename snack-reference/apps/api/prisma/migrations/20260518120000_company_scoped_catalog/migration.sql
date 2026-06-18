-- AlterTable
ALTER TABLE "Category" ADD COLUMN "companyId" INTEGER;

-- AlterTable
ALTER TABLE "Product" ADD COLUMN "companyId" INTEGER;

-- Backfill existing rows to first company (dev seed reset recommended after migrate)
UPDATE "Category" SET "companyId" = (SELECT MIN(id) FROM "Company") WHERE "companyId" IS NULL;
UPDATE "Product" SET "companyId" = (SELECT MIN(id) FROM "Company") WHERE "companyId" IS NULL;

ALTER TABLE "Category" ALTER COLUMN "companyId" SET NOT NULL;
ALTER TABLE "Product" ALTER COLUMN "companyId" SET NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Category_companyId_parentId_name_key" ON "Category"("companyId", "parentId", "name");

-- AddForeignKey
ALTER TABLE "Category" ADD CONSTRAINT "Category_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Product" ADD CONSTRAINT "Product_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
