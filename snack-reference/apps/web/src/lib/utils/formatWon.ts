import { formatPrice } from '@/lib/utils/formatPrice';

export function formatWon(amount: number): string {
  return `${formatPrice(amount)}원`;
}
