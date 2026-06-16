import { randomInt, randomUUID } from 'node:crypto';
import { OrderStatus, Role, type Prisma } from '@prisma/client';

const DEFAULT_LINK_URL = 'https://example.com';
const DELIVERY_FEE = 3000;

const ORDER_STATUS_POOL: OrderStatus[] = [
  'PENDING',
  'PENDING',
  'REJECTED',
  'CANCELED',
  'APPROVED',
  'APPROVED',
  'APPROVED',
  'INSTANT_APPROVED',
  'INSTANT_APPROVED',
];

const PAYMENT_METHODS = ['카드', '간편결제', '가상계좌', '계좌이체'] as const;

const REQUEST_MESSAGES = [
  '팀 회의용 스낵 부탁드립니다.',
  '오후 간식으로 주문합니다.',
  '야근용 간식이 필요해요.',
  '이번 주 워크샵용입니다.',
  '빠른 승인 부탁드립니다.',
  '개발팀 스낵 재고 보충 요청드립니다.',
];

const ADMIN_MESSAGES = [
  '주문이 승인되었습니다.',
  '승인 완료. 오후에 배송 예정입니다.',
  '관리자 확인 후 승인 처리했습니다.',
  '재고 확인 후 승인되었습니다.',
];

const REJECT_MESSAGES = [
  '예산 초과로 반려되었습니다.',
  '중복 주문으로 반려되었습니다.',
];

export const RANDOM_SEED_CONFIG = {
  favorites: { min: 20, max: 45 },
  cartItems: { min: 12, max: 35 },
  invites: { min: 4, max: 10 },
  orders: { min: 10, max: 18 },
  maxReceiptLinesPerOrder: 4,
  /** APPROVED / INSTANT_APPROVED 주문 중 결제 완료 비율 */
  paymentChance: 0.55,
} as const;

export interface CategoryMockRow {
  name: string;
  parentName: string | null;
}

export interface ProductMockRowNew {
  categoryName: string;
  name: string;
  price: number;
  imageUrl: string;
}

export interface ProductMockRowLegacy {
  categoryId: number;
  name: string;
  price: number;
  imageUrl: string;
  creatorId?: string;
  linkUrl?: string;
  cumulativeSales?: number;
  createdAt?: Date;
  updatedAt?: Date;
  deletedAt?: Date | null;
}

export type ProductMockRow = ProductMockRowNew | ProductMockRowLegacy;

function isNewProductRow(row: ProductMockRow): row is ProductMockRowNew {
  return 'categoryName' in row && typeof row.categoryName === 'string';
}

export interface SeedUser {
  id: string;
  name: string;
  role: Role;
  companyId: number;
}

export interface SeedProduct {
  id: number;
  name: string;
  price: number;
  imageUrl: string;
  companyId: number;
}

function categoryKey(parentName: string | null, name: string): string {
  return `${parentName ?? ''}|${name}`;
}

export function resolveParentCategoryId(
  parentName: string,
  idByKey: Map<string, number>,
): number {
  const parentId = idByKey.get(categoryKey(null, parentName));
  if (parentId === undefined) {
    throw new Error(`Category parent not found: "${parentName}"`);
  }
  return parentId;
}

export function registerCategoryId(
  idByKey: Map<string, number>,
  parentName: string | null,
  name: string,
  id: number,
): void {
  idByKey.set(categoryKey(parentName, name), id);
}

export function resolveCategoryId(
  categoryName: string,
  categories: { id: number; name: string; parentId: number | null }[],
): number {
  const matches = categories.filter((c) => c.name === categoryName);
  if (matches.length === 0) {
    throw new Error(`Product category not found: "${categoryName}"`);
  }
  if (matches.length === 1) {
    return matches[0].id;
  }
  const child = matches.find((c) => c.parentId !== null);
  return (child ?? matches[0]).id;
}

function resolveProductCategoryId(
  row: ProductMockRow,
  categories: { id: number; name: string; parentId: number | null }[],
): number {
  if (isNewProductRow(row)) {
    return resolveCategoryId(row.categoryName, categories);
  }

  return categories[row.categoryId - 1].id;
}

export function buildProductSeedRows(
  productRows: ProductMockRow[],
  categories: { id: number; name: string; parentId: number | null }[],
  userIds: string[],
  companyId: number,
): Prisma.ProductCreateManyInput[] {
  if (userIds.length === 0) {
    throw new Error('No users available for product creatorId');
  }

  const now = Date.now();
  const dayMs = 24 * 60 * 60 * 1000;

  return productRows.map((row, index) => {
    const categoryId = resolveProductCategoryId(row, categories);
    const creatorId =
      !isNewProductRow(row) && row.creatorId
        ? row.creatorId
        : userIds[randomInt(0, userIds.length)];
    const daysAgo = randomInt(0, 90);
    const createdAt =
      !isNewProductRow(row) && row.createdAt
        ? row.createdAt
        : new Date(now - daysAgo * dayMs - index * 60_000);
    const updatedAt =
      !isNewProductRow(row) && row.updatedAt ? row.updatedAt : createdAt;

    return {
      companyId,
      categoryId,
      creatorId,
      name: row.name,
      price: row.price,
      imageUrl: row.imageUrl,
      linkUrl: !isNewProductRow(row) && row.linkUrl ? row.linkUrl : DEFAULT_LINK_URL,
      cumulativeSales:
        !isNewProductRow(row) && row.cumulativeSales !== undefined
          ? row.cumulativeSales
          : randomInt(0, 200),
      createdAt,
      updatedAt,
      deletedAt: isNewProductRow(row) ? null : (row.deletedAt ?? null),
    };
  });
}

function randomInRange(min: number, max: number): number {
  return randomInt(min, max + 1);
}

function pickOne<T>(items: readonly T[]): T {
  return items[randomInt(0, items.length)];
}

function pickManyUnique<T>(items: readonly T[], count: number): T[] {
  const pool = [...items];
  const result: T[] = [];
  const n = Math.min(count, pool.length);
  for (let i = 0; i < n; i += 1) {
    const idx = randomInt(0, pool.length - 1);
    result.push(pool[idx]);
    pool.splice(idx, 1);
  }
  return result;
}

function randomPastDate(daysBackMax: number): Date {
  const daysAgo = randomInt(0, daysBackMax);
  const hours = randomInt(0, 23);
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  date.setHours(hours, randomInt(0, 59), 0, 0);
  return date;
}

function buildUniquePairsForCompany(
  users: SeedUser[],
  products: SeedProduct[],
  count: number,
): { userId: string; productId: number }[] {
  const pairs = new Set<string>();
  const result: { userId: string; productId: number }[] = [];
  const maxAttempts = count * 30;
  let attempts = 0;

  while (result.length < count && attempts < maxAttempts) {
    attempts += 1;
    const user = pickOne(users);
    const companyProducts = products.filter((p) => p.companyId === user.companyId);
    if (companyProducts.length === 0) continue;
    const product = pickOne(companyProducts);
    const key = `${user.id}:${String(product.id)}`;
    if (pairs.has(key)) continue;
    pairs.add(key);
    result.push({ userId: user.id, productId: product.id });
  }

  return result;
}

export function generateFavorites(users: SeedUser[], products: SeedProduct[]) {
  const count = randomInRange(
    RANDOM_SEED_CONFIG.favorites.min,
    RANDOM_SEED_CONFIG.favorites.max,
  );

  return buildUniquePairsForCompany(users, products, count).map((pair) => ({
    ...pair,
    createdAt: randomPastDate(60),
  }));
}

export function generateCartItems(users: SeedUser[], products: SeedProduct[]) {
  const count = randomInRange(
    RANDOM_SEED_CONFIG.cartItems.min,
    RANDOM_SEED_CONFIG.cartItems.max,
  );

  return buildUniquePairsForCompany(users, products, count).map((pair) => {
    const createdAt = randomPastDate(45);
    const maybeDeleted = randomInt(0, 4) === 0;
    return {
      ...pair,
      quantity: randomInRange(1, 5),
      deletedAt: maybeDeleted ? randomPastDate(30) : null,
      createdAt,
      updatedAt: maybeDeleted ? randomPastDate(20) : createdAt,
    };
  });
}

export function generateInvites(
  users: SeedUser[],
  firstCompanyId: number,
  secondCompanyId: number | undefined,
) {
  const inviters = users.filter(
    (u) => u.role === Role.ADMIN || u.role === Role.SUPER_ADMIN,
  );
  if (inviters.length === 0) {
    return [];
  }

  const count = randomInRange(
    RANDOM_SEED_CONFIG.invites.min,
    RANDOM_SEED_CONFIG.invites.max,
  );
  const roles: Role[] = [Role.USER, Role.USER, Role.USER, Role.ADMIN];
  const result: Prisma.InviteCreateManyInput[] = [];

  for (let i = 0; i < count; i += 1) {
    const inviter = pickOne(inviters);
    const isExpired = randomInt(0, 4) === 0;
    const isUsed = !isExpired && randomInt(0, 3) === 0;
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + (isExpired ? -randomInRange(5, 30) : randomInRange(3, 14)));

    const companyId =
      inviter.companyId === firstCompanyId
        ? firstCompanyId
        : (secondCompanyId ?? firstCompanyId);

    result.push({
      id: randomUUID(),
      email: `seed-invite-${String(i + 1)}-${String(randomInt(1000, 9999))}@example.com`,
      name: `초대${String(i + 1)}`,
      companyId,
      invitedById: inviter.id,
      expiresAt,
      isUsed,
      role: pickOne(roles),
    });
  }

  return result;
}

interface GeneratedOrderBundle {
  orders: Prisma.OrderCreateManyInput[];
  receipts: Prisma.ReceiptCreateManyInput[];
  payments: Prisma.PaymentCreateManyInput[];
}

export function generateOrdersWithReceiptsAndPayments(
  users: SeedUser[],
  products: SeedProduct[],
): GeneratedOrderBundle {
  const orders: Prisma.OrderCreateManyInput[] = [];
  const receipts: Prisma.ReceiptCreateManyInput[] = [];
  const payments: Prisma.PaymentCreateManyInput[] = [];

  const orderCount = randomInRange(
    RANDOM_SEED_CONFIG.orders.min,
    RANDOM_SEED_CONFIG.orders.max,
  );

  const adminsByCompany = new Map<number, SeedUser[]>();
  for (const user of users) {
    if (user.role !== Role.ADMIN && user.role !== Role.SUPER_ADMIN) continue;
    const list = adminsByCompany.get(user.companyId) ?? [];
    list.push(user);
    adminsByCompany.set(user.companyId, list);
  }

  for (let i = 0; i < orderCount; i += 1) {
    const orderUser = pickOne(users);
    const companyAdmins = adminsByCompany.get(orderUser.companyId) ?? [];
    const approverAdmin = companyAdmins.length > 0 ? pickOne(companyAdmins) : null;
    const status = pickOne(ORDER_STATUS_POOL);
    const createdAt = randomPastDate(90);
    const orderId = randomUUID();

    const lineCount = randomInRange(1, RANDOM_SEED_CONFIG.maxReceiptLinesPerOrder);
    const companyProducts = products.filter((p) => p.companyId === orderUser.companyId);
    if (companyProducts.length === 0) continue;
    const lineProducts = pickManyUnique(companyProducts, lineCount);

    let productsPriceTotal = 0;
    for (const product of lineProducts) {
      const quantity = randomInRange(1, 3);
      const lineTotal = product.price * quantity;
      productsPriceTotal += lineTotal;
      receipts.push({
        productId: product.id,
        orderId,
        productName: product.name,
        price: product.price,
        imageUrl: product.imageUrl,
        quantity,
        createdAt,
      });
    }

    const isApproved =
      status === OrderStatus.APPROVED || status === OrderStatus.INSTANT_APPROVED;
    const isRejected = status === OrderStatus.REJECTED;
    const isInstant = status === OrderStatus.INSTANT_APPROVED;

    let approver: string | null = null;
    let adminMessage: string | null = null;
    const requestMessage: string | null = pickOne(REQUEST_MESSAGES);

    if (isApproved || isRejected) {
      approver = isInstant ? orderUser.name : (approverAdmin?.name ?? orderUser.name);
      adminMessage = isRejected ? pickOne(REJECT_MESSAGES) : pickOne(ADMIN_MESSAGES);
    } else if (status === OrderStatus.CANCELED) {
      adminMessage = '주문이 취소되었습니다.';
    }

    orders.push({
      id: orderId,
      companyId: orderUser.companyId,
      userId: orderUser.id,
      approver,
      adminMessage,
      requestMessage,
      deliveryFee: DELIVERY_FEE,
      productsPriceTotal,
      status,
      createdAt,
      updatedAt: createdAt,
      paymentGroupId: null,
    });

    if (isApproved && randomInt(0, 100) < RANDOM_SEED_CONFIG.paymentChance * 100) {
      const totalAmount = productsPriceTotal + DELIVERY_FEE;
      const vat = Math.floor(totalAmount / 11);
      const approvedAt = new Date(createdAt.getTime() + randomInRange(1, 48) * 60 * 60 * 1000);

      payments.push({
        paymentKey: `seed_pay_${randomUUID()}`,
        orderId,
        orderName:
          lineProducts.length === 1
            ? lineProducts[0].name
            : `${lineProducts[0].name} 외 ${String(lineProducts.length - 1)}건`,
        method: pickOne(PAYMENT_METHODS),
        requestedAt: createdAt.toISOString(),
        approvedAt: approvedAt.toISOString(),
        totalAmount,
        suppliedAmount: totalAmount - vat,
        vat,
      });
    }
  }

  return { orders, receipts, payments };
}
