'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { getAdminOrderForPaymentSuccess, getPaymentGroup } from '@/lib/api/orderManage.api';
import { confirmPaymentApi } from '@/lib/api/payment.api';
import {
  clearPaymentAdminMessage,
  readPaymentAdminMessage,
} from '@/lib/utils/paymentAdminMessage';
import { clearPaymentBatch, readPaymentBatch } from '@/lib/utils/paymentBatchSession';
import { useCheckoutStore } from '@/lib/payment/checkoutStore';
import type { PaymentBatch } from '@/lib/payment/types';
import type { OrderWithReceipts } from '@/types/order.types';
import * as styles from './success.css';

interface Props {
  orderId?: string;
  amount?: string;
  paymentKey?: string;
}

type CheckoutResolve =
  | { kind: 'single'; order: OrderWithReceipts }
  | { kind: 'batch'; batch: PaymentBatch };

async function resolveCheckout(orderId: string): Promise<CheckoutResolve> {
  const sessionBatch = readPaymentBatch(orderId);
  if (sessionBatch) {
    return { kind: 'batch', batch: sessionBatch };
  }

  const storeBatch = useCheckoutStore.getState().paymentBatch;
  if (storeBatch?.groupId === orderId) {
    return { kind: 'batch', batch: storeBatch };
  }

  try {
    const order = await getAdminOrderForPaymentSuccess(orderId);
    return { kind: 'single', order };
  } catch {
    const batch = await getPaymentGroup(orderId);
    return { kind: 'batch', batch };
  }
}

export default function SuccessClient({ orderId, amount, paymentKey }: Props) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const adminMessageFromStore = useCheckoutStore((s) => s.adminMessage);
  const clearCheckout = useCheckoutStore((s) => s.clearCheckout);

  const adminMessage = useMemo(() => {
    if (orderId) {
      const fromSession = readPaymentAdminMessage(orderId);
      if (fromSession) return fromSession;
    }
    const trimmed = adminMessageFromStore?.trim();
    if (!trimmed) return;
    return trimmed;
  }, [orderId, adminMessageFromStore]);

  const [done, setDone] = useState(false);
  const hasConfirmed = useRef(false);

  const {
    data: checkout,
    isPending,
    isError,
    error: resolveError,
  } = useQuery({
    queryKey: ['checkoutResolve', orderId],
    queryFn: () => resolveCheckout(orderId ?? ''),
    enabled: Boolean(orderId),
    retry: false,
  });

  useEffect(() => {
    if (hasConfirmed.current || !orderId || !amount || !paymentKey || !checkout) return;

    if (checkout.kind === 'batch') {
      if (String(checkout.batch.totalAmount) !== amount) {
        router.replace('/fail?message=가격 정보가 일치하지 않습니다.');
        return;
      }
      hasConfirmed.current = true;
      void (async () => {
        try {
          await confirmPaymentApi({ orderId, amount, paymentKey, adminMessage });
          clearPaymentAdminMessage(orderId);
          clearPaymentBatch(orderId);
          clearCheckout();
          void queryClient.invalidateQueries({ queryKey: ['unpaidOrders'] });
          void queryClient.invalidateQueries({ queryKey: ['budgetSummary'] });
          setDone(true);
        } catch (error) {
          const message = error instanceof Error ? error.message : '결제 승인에 실패했습니다.';
          router.replace(`/fail?message=${encodeURIComponent(message)}`);
        }
      })();
      return;
    }

    const expected = String(checkout.order.productsPriceTotal + checkout.order.deliveryFee);
    if (expected !== amount) {
      router.replace('/fail?message=가격 정보가 일치하지 않습니다.');
      return;
    }

    hasConfirmed.current = true;

    void (async () => {
      try {
        await confirmPaymentApi({
          orderId,
          amount,
          paymentKey,
          adminMessage: (() => {
            const fromStore = adminMessage?.trim();
            if (fromStore) return fromStore;
            const fromOrder = checkout.order.adminMessage?.trim();
            if (fromOrder) return fromOrder;
          })(),
        });
        clearPaymentAdminMessage(orderId);
        clearCheckout();
        void queryClient.invalidateQueries({ queryKey: ['unpaidOrders'] });
        void queryClient.invalidateQueries({ queryKey: ['budgetSummary'] });
        setDone(true);
      } catch (error) {
        const message = error instanceof Error ? error.message : '결제 승인에 실패했습니다.';
        router.replace(`/fail?message=${encodeURIComponent(message)}`);
      }
    })();
  }, [
    checkout,
    amount,
    orderId,
    paymentKey,
    router,
    clearCheckout,
    adminMessage,
    queryClient,
  ]);

  if (!orderId || !amount || !paymentKey) {
    return (
      <div className={styles.page}>
        <h1 className={styles.title}>결제 정보가 올바르지 않습니다</h1>
        <p className={styles.errorText} role="alert">
          토스 결제 후 전달된 주문 정보가 없습니다.
        </p>
        <button
          type="button"
          className={styles.button}
          onClick={() => { router.push('/order-manage/payment'); }}
        >
          돌아가기
        </button>
      </div>
    );
  }

  if (isError) {
    const message =
      resolveError instanceof Error ? resolveError.message : '주문 정보를 불러오지 못했습니다.';
    return (
      <div className={styles.page}>
        <h1 className={styles.title}>결제 승인을 진행할 수 없습니다</h1>
        <p className={styles.errorText} role="alert">
          {message}
        </p>
        <button
          type="button"
          className={styles.button}
          onClick={() => { router.push('/order-manage/payment'); }}
        >
          돌아가기
        </button>
      </div>
    );
  }

  if (isPending || !done) {
    return (
      <div className={styles.page} role="status" aria-label="로딩 중">
        <div className={styles.spinner} />
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>결제를 완료했어요</h1>
      <button
        type="button"
        className={styles.button}
        onClick={() => { router.push('/order-manage/payment'); }}
      >
        닫기
      </button>
    </div>
  );
}
