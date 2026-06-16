import path from 'node:path';
import { config } from 'dotenv';
import { PrismaClient, Role } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { hash } from 'bcrypt';
import { categoryMockData } from './mocks/category.mock';
import { createPgPool } from '../src/prisma/pg-pool';
import { companyMockData } from './mocks/company.mock';
import { monthlyBudgetMockData } from './mocks/monthly-budget.mock';
import { productMockData } from './mocks/product.mock';
import { userMockData } from './mocks/user.mock';
import {
  buildProductSeedRows,
  generateCartItems,
  generateFavorites,
  generateInvites,
  generateOrdersWithReceiptsAndPayments,
  registerCategoryId,
  resolveParentCategoryId,
} from './seed/seed-random';
import { seedBoardForCompany, seedFaqForCompany } from './seed/board-faq.seed';

const envFile = process.env.NODE_ENV === 'production' ? '.env.production' : '.env.development';
if (!process.env.DATABASE_URL?.trim()) {
  config({ path: path.resolve(process.cwd(), 'env', envFile) });
}

function resolveDatabaseUrl(): string {
  const url = process.env.DATABASE_URL?.trim();
  if (!url) {
    throw new Error(
      'DATABASE_URL is not set. Export Render External URL or set env/.env.development.',
    );
  }
  return url;
}

const connectionString = resolveDatabaseUrl();
const pool = createPgPool(connectionString);
const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('🌱 Starting database seeding...');

  console.log('🗑️ Deleting existing data...');
  await prisma.receipt.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.order.deleteMany();
  await prisma.boardPostLike.deleteMany();
  await prisma.boardComment.deleteMany();
  await prisma.boardPost.deleteMany();
  await prisma.faqItem.deleteMany();
  await prisma.favorite.deleteMany();
  await prisma.invite.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.product.deleteMany();
  await prisma.user.deleteMany();
  await prisma.monthlyBudget.deleteMany();
  await prisma.category.deleteMany();
  await prisma.company.deleteMany();

  console.log('🔄 Resetting autoincrement sequences...');
  await prisma.$executeRaw`ALTER SEQUENCE "Company_id_seq" RESTART WITH 1;`;
  await prisma.$executeRaw`ALTER SEQUENCE "Category_id_seq" RESTART WITH 1;`;
  await prisma.$executeRaw`ALTER SEQUENCE "Product_id_seq" RESTART WITH 1;`;
  await prisma.$executeRaw`ALTER SEQUENCE "CartItem_id_seq" RESTART WITH 1;`;
  await prisma.$executeRaw`ALTER SEQUENCE "Receipt_id_seq" RESTART WITH 1;`;
  await prisma.$executeRaw`ALTER SEQUENCE "Payment_id_seq" RESTART WITH 1;`;
  await prisma.$executeRaw`ALTER SEQUENCE "Favorite_id_seq" RESTART WITH 1;`;
  await prisma.$executeRaw`ALTER SEQUENCE "MonthlyBudget_id_seq" RESTART WITH 1;`;

  console.log('📦 Seeding companies...');
  await prisma.company.createMany({
    data: companyMockData,
    skipDuplicates: true,
  });

  const createdCompanies = await prisma.company.findMany({ orderBy: { id: 'asc' } });
  const firstCompanyId = createdCompanies[0]?.id;
  const secondCompanyId = createdCompanies[1]?.id;

  if (!firstCompanyId) {
    throw new Error('No company created');
  }

  console.log('👥 Seeding users...');
  const hashedUserData = await Promise.all(
    userMockData.map(async (user, index) => ({
      id: user.id,
      email: user.email,
      name: user.name,
      password: await hash(user.password, 10),
      role: user.role as Role,
      companyId: index === 1 && secondCompanyId ? secondCompanyId : firstCompanyId,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
      deletedAt: user.deletedAt,
    })),
  );

  await prisma.user.createMany({
    data: hashedUserData,
    skipDuplicates: true,
  });

  const users = await prisma.user.findMany({
    select: { id: true, name: true, role: true, companyId: true },
    orderBy: { id: 'asc' },
  });

  console.log('💰 Seeding monthly budgets...');
  await prisma.monthlyBudget.createMany({
    data: monthlyBudgetMockData.map((budget) => ({
      ...budget,
      companyId: budget.companyId === 1 ? firstCompanyId : secondCompanyId,
    })),
    skipDuplicates: true,
  });

  console.log('🏷️ Seeding categories (per company)...');
  const allCategories: { id: number; name: string; parentId: number | null; companyId: number }[] = [];

  for (const company of createdCompanies) {
    const categoryIdByKey = new Map<string, number>();

    for (const row of categoryMockData) {
      const parentId =
        row.parentName === null ? null : resolveParentCategoryId(row.parentName, categoryIdByKey);

      const createdCategory = await prisma.category.create({
        data: {
          companyId: company.id,
          name: row.name,
          parentId,
        },
      });

      registerCategoryId(categoryIdByKey, row.parentName, row.name, createdCategory.id);
      allCategories.push(createdCategory);
    }
  }

  console.log('🍪 Seeding products (per company)...');
  const allProductRows: Awaited<ReturnType<typeof buildProductSeedRows>> = [];

  for (const company of createdCompanies) {
    const categories = allCategories.filter((c) => c.companyId === company.id);
    const companyUserIds = users.filter((u) => u.companyId === company.id).map((u) => u.id);
    const productRows = buildProductSeedRows(
      productMockData,
      categories,
      companyUserIds,
      company.id,
    );
    allProductRows.push(...productRows);
  }

  await prisma.product.createMany({
    data: allProductRows,
    skipDuplicates: true,
  });

  const products = await prisma.product.findMany({
    select: { id: true, name: true, price: true, imageUrl: true, companyId: true },
    orderBy: { id: 'asc' },
  });

  console.log('🛒 Seeding cart items (random)...');
  const cartItems = generateCartItems(users, products);
  if (cartItems.length > 0) {
    await prisma.cartItem.createMany({ data: cartItems, skipDuplicates: true });
  }

  console.log('📋 Seeding orders, receipts, payments (random)...');
  const { orders, receipts, payments } = generateOrdersWithReceiptsAndPayments(users, products);

  if (orders.length > 0) {
    await prisma.order.createMany({ data: orders, skipDuplicates: true });
  }
  if (receipts.length > 0) {
    await prisma.receipt.createMany({ data: receipts, skipDuplicates: true });
  }
  if (payments.length > 0) {
    await prisma.payment.createMany({ data: payments, skipDuplicates: true });
  }

  console.log('📧 Seeding invites (random)...');
  const invites = generateInvites(users, firstCompanyId, secondCompanyId);
  if (invites.length > 0) {
    await prisma.invite.createMany({ data: invites, skipDuplicates: true });
  }

  console.log('❤️ Seeding favorites (random)...');
  const favorites = generateFavorites(users, products);
  if (favorites.length > 0) {
    await prisma.favorite.createMany({ data: favorites, skipDuplicates: true });
  }

  const usersById = new Map(users.map((u) => [u.id, { id: u.id, name: u.name }]));
  console.log('📋 Seeding FAQ items (per company)...');
  for (const company of createdCompanies) {
    await seedFaqForCompany(prisma, company.id);
  }
  for (const company of createdCompanies) {
    await seedBoardForCompany(prisma, company.id, usersById);
  }

  const orderStatusCounts = await prisma.order.groupBy({
    by: ['status'],
    _count: { status: true },
  });

  console.log('✅ Database seeding completed successfully!');
  console.log(`   - Categories: ${String(allCategories.length)}`);
  console.log(`   - Products: ${String(products.length)}`);
  console.log(`   - Cart items: ${String(cartItems.length)}`);
  console.log(
    `   - Orders: ${String(orders.length)} (receipts: ${String(receipts.length)}, payments: ${String(payments.length)})`,
  );
  console.log(`   - Invites: ${String(invites.length)}`);
  console.log(`   - Favorites: ${String(favorites.length)}`);
  console.log(
    `   - Order statuses: ${orderStatusCounts.map((s) => `${s.status}=${String(s._count.status)}`).join(', ')}`,
  );
}

main()
  .catch((error: unknown) => {
    console.error('❌ Error during seeding:', error);
    // eslint-disable-next-line unicorn/no-process-exit -- CLI seed script
    process.exit(1);
  })
  // eslint-disable-next-line unicorn/prefer-top-level-await -- disconnect pool in finally
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
