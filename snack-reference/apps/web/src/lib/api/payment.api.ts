import { cookieFetch } from '@/lib/api/fetchClient.api';

export const confirmPaymentApi = async (body: {
  orderId: string;
  amount: string;
  paymentKey: string;
  adminMessage?: string;
}) => {
  return cookieFetch<Record<string, unknown>>('/payments/confirm', {
    method: 'POST',
    body: JSON.stringify(body),
  });
};

export const cancelPaymentApi = async (orderId: string) => {
  return cookieFetch<{ message: string }>('/payments/cancel', {
    method: 'PATCH',
    body: JSON.stringify({ orderId }),
  });
};
