import type { PaymentBatch } from '@/lib/payment/types';

const STORAGE_PREFIX = 'snack:payment-batch:';

export function persistPaymentBatch(batch: PaymentBatch): void {
  sessionStorage.setItem(`${STORAGE_PREFIX}${batch.groupId}`, JSON.stringify(batch));
}

export function readPaymentBatch(groupId: string): PaymentBatch | null {
  const raw = sessionStorage.getItem(`${STORAGE_PREFIX}${groupId}`);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as PaymentBatch;
    if (
      typeof parsed.groupId === 'string' &&
      typeof parsed.totalAmount === 'number' &&
      typeof parsed.orderName === 'string' &&
      Array.isArray(parsed.orderIds)
    ) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function clearPaymentBatch(groupId: string): void {
  sessionStorage.removeItem(`${STORAGE_PREFIX}${groupId}`);
}
