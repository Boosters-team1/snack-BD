import { formatPrice } from '@/lib/utils/formatPrice';

export function budgetComparePhrase(
  current: number,
  previous: number,
  unit: string,
  more: string,
  less: string,
): string {
  const diff = current - previous;
  if (diff === 0) return `지난 ${unit}과 같아요`;
  const abs = formatPrice(Math.abs(diff));
  return diff > 0 ? `지난 ${unit}보다 ${abs}원 ${more}` : `지난 ${unit}보다 ${abs}원 ${less}`;
}
