const STORAGE_PREFIX = 'snack:payment-admin-message:';

export function persistPaymentAdminMessage(orderId: string, message: string | null): void {
  const key = `${STORAGE_PREFIX}${orderId}`;
  const trimmed = message?.trim();
  if (!trimmed) {
    sessionStorage.removeItem(key);
    return;
  }
  sessionStorage.setItem(key, trimmed);
}

export function readPaymentAdminMessage(orderId: string): string | undefined {
  const value = sessionStorage.getItem(`${STORAGE_PREFIX}${orderId}`);
  const trimmed = value?.trim();
  if (!trimmed) return;
  return trimmed;
}

export function clearPaymentAdminMessage(orderId: string): void {
  sessionStorage.removeItem(`${STORAGE_PREFIX}${orderId}`);
}
