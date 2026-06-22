import type { OrderListOrderBy } from '@/types/order.types';

export const ORDER_LIST_SORT_OPTIONS: { label: string; value: OrderListOrderBy }[] = [
  { label: '최신순', value: 'latest' },
  { label: '낮은금액순', value: 'priceLow' },
  { label: '높은금액순', value: 'priceHigh' },
];
