'use client';

import { loadTossPayments, type TossPaymentsWidgets } from '@tosspayments/tosspayments-sdk';
import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/providers/AuthProvider';
import { useCheckoutStore } from '@/lib/payment/checkoutStore';
import { persistPaymentAdminMessage } from '@/lib/utils/paymentAdminMessage';
import { persistPaymentBatch } from '@/lib/utils/paymentBatchSession';
import { usePreventLeave } from '@/hooks/usePreventLeave';
import * as styles from './checkout.css';

export default function CheckoutClient() {
  const router = useRouter();
  const { user } = useAuth();
  const order = useCheckoutStore((s) => s.order);
  const paymentBatch = useCheckoutStore((s) => s.paymentBatch);
  const adminMessage = useCheckoutStore((s) => s.adminMessage);

  const [amount, setAmount] = useState(() => ({
    currency: 'KRW',
    value: paymentBatch?.totalAmount ?? (order ? order.productsPriceTotal + order.deliveryFee : 0),
  }));
  const [ready, setReady] = useState(false);
  const [widgets, setWidgets] = useState<TossPaymentsWidgets | null>(null);

  const clientKey = process.env.NEXT_PUBLIC_CLIENT_KEY ?? '';
  const customerKey = user?.id ?? '';

  const checkoutId = paymentBatch?.groupId ?? order?.id ?? '';
  const { allowLeave } = usePreventLeave(Boolean(checkoutId));

  const orderName = useMemo(() => {
    if (paymentBatch) return paymentBatch.orderName;
    if (!order?.receipts.length) return '주문';
    if (order.receipts.length === 1) return order.receipts[0].productName;
    return `${order.receipts[0].productName} 외 ${String(order.receipts.length - 1)}건`;
  }, [order, paymentBatch]);

  const totalAmount = paymentBatch?.totalAmount ?? (order ? order.productsPriceTotal + order.deliveryFee : 0);

  if (totalAmount > 0 && amount.value !== totalAmount) {
    setAmount({ currency: 'KRW', value: totalAmount });
  }

  useEffect(() => {
    if (!clientKey || !customerKey) return;

    void (async () => {
      const tossPayments = await loadTossPayments(clientKey);
      setWidgets(tossPayments.widgets({ customerKey }));
    })();
  }, [clientKey, customerKey]);

  useEffect(() => {
    if (!widgets) return;

    void (async () => {
      await widgets.setAmount(amount);
      await Promise.all([
        widgets.renderPaymentMethods({ selector: '#payment-method', variantKey: 'DEFAULT' }),
        widgets.renderAgreement({ selector: '#agreement', variantKey: 'AGREEMENT' }),
      ]);
      setReady(true);
    })();
  }, [widgets, amount]);

  useEffect(() => {
    if (widgets) {
      void widgets.setAmount(amount);
    }
  }, [widgets, amount]);

  if (!order && !paymentBatch) {
    return (
      <div className={styles.page}>
        <div className={styles.box}>
          <p className={styles.centerMessage} role="alert">
            유효하지 않은 주문 정보입니다.
          </p>
          <button
            type="button"
            className={styles.payButton}
            onClick={() => { router.push('/order-manage/payment'); }}
          >
            구매 요청 결재로
          </button>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className={styles.page}>
        <div className={styles.box}>
          <p className={styles.centerMessage} role="status">
            로그인한 유저만 이용할 수 있습니다.
          </p>
        </div>
      </div>
    );
  }

  if (!clientKey) {
    return (
      <div className={styles.page}>
        <div className={styles.box}>
          <p className={styles.centerMessage} role="alert">
            결제 클라이언트 키(NEXT_PUBLIC_CLIENT_KEY)가 설정되지 않았습니다.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.box}>
        <h1 className={styles.pageTitle}>결제</h1>
        <section aria-label="결제 수단 선택" id="payment-method" />
        <aside aria-label="이용 약관" id="agreement" />
        {ready ? (
          <button
            type="button"
            className={styles.payButton}
            onClick={() => {
              void (async () => {
                if (!widgets || !checkoutId) return;
                try {
                  allowLeave();
                  persistPaymentAdminMessage(checkoutId, adminMessage);
                  if (paymentBatch) {
                    persistPaymentBatch(paymentBatch);
                  }
                  await widgets.requestPayment({
                    orderId: checkoutId,
                    orderName,
                    successUrl: `${globalThis.location.origin}/success`,
                    failUrl: `${globalThis.location.origin}/fail?orderId=${checkoutId}`,
                    customerEmail: user.email,
                    customerName: user.name,
                  });
                } catch (error) {
                  console.error(error);
                }
              })();
            }}
          >
            결제하기
          </button>
        ) : (
          <div role="status" aria-label="로딩 중" className={styles.spinnerWrap}>
            <div className={styles.spinner} />
          </div>
        )}
      </div>
    </div>
  );
}
