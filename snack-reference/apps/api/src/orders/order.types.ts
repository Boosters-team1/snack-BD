import type { Prisma } from '@prisma/client';

export type OrderListOrderBy = 'latest' | 'priceLow' | 'priceHigh';

export type AdminOrderTabStatus = 'pending' | 'unpaid' | 'approved';

/** Prisma `order.findMany({ orderBy })` clause for the Order model. */
export type OrderSortInput = Prisma.OrderOrderByWithRelationInput;
