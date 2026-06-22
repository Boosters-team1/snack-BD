import type { MyProductOrderBy } from '@/types/product.types';

export const SORT_OPTIONS: { label: string; value: MyProductOrderBy }[] = [
  { label: '최신순', value: 'latest' },
  { label: '낮은 가격순', value: 'priceLow' },
  { label: '높은 가격순', value: 'priceHigh' },
];

export function truncateLink(url: string, max = 14): string {
  const stripped = url.replace(/^https?:\/\//, '');
  if (stripped.length <= max) return stripped;
  return `${stripped.slice(0, max)}…`;
}
