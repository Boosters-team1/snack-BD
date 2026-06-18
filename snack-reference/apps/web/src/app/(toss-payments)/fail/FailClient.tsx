'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { cancelPaymentApi } from '@/lib/api/payment.api';
import { clearPaymentAdminMessage } from '@/lib/utils/paymentAdminMessage';
import { useCheckoutStore } from '@/lib/payment/checkoutStore';
import * as styles from './fail.css';

export default function FailClient({
  message,
  orderId,
}: {
  message?: string;
  orderId?: string;
}) {
  const router = useRouter();
  const clearCheckout = useCheckoutStore((s) => s.clearCheckout);
  const hasCanceled = useRef(false);

  useEffect(() => {
    if (!orderId || hasCanceled.current) return;
    hasCanceled.current = true;

    void (async () => {
      try {
        await cancelPaymentApi(orderId);
      } catch {
        // 이미 삭제되었거나 권한 없음 — 무시
      } finally {
        clearPaymentAdminMessage(orderId);
        clearCheckout();
      }
    })();
  }, [orderId, clearCheckout]);

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>결제를 실패했어요</h1>
      <p className={styles.message} role="alert">
        {message ? `실패 사유: ${message}` : '결제가 완료되지 않았습니다.'}
      </p>
      <button type="button" className={styles.button} onClick={() => { router.push('/order-manage/payment'); }}>
        구매 요청 결재로 돌아가기
      </button>
    </div>
  );
}
