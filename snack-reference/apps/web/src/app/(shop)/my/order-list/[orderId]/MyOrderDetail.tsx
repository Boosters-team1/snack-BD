'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import Toast from '@/components/ui/Toast';
import { formatCategoryLabel } from '@/lib/utils/formatCategoryLabel';
import OrderDetailAccordion from '@/app/(admin)/_shared/orderDetail/OrderDetailAccordion';
import OrderDetailProductRow from '@/app/(admin)/_shared/orderDetail/OrderDetailProductRow';
import ReadOnlyField from '@/app/(admin)/_shared/orderDetail/ReadOnlyField';
import { addToCart } from '@/lib/api/cart.api';
import { cancelOrder, getMyOrder } from '@/lib/api/order.api';
import { cartItemsQueryKey } from '@/lib/queryKeys/cart';
import { getCategoryTree } from '@/lib/api/product.api';
import { formatPrice } from '@/lib/utils/formatPrice';
import { formatRegistrationDate } from '@/lib/utils/formatRegistrationDate';
import {
  formatMyOrderResultStatus,
  getOrderTotalAmount,
  isPendingStatus,
} from '@/lib/utils/orderDisplay';
import { useAuth } from '@/providers/AuthProvider';
import { cancelBtn } from '../orderList.css';
import * as styles from './myOrderDetail.css';

interface Props {
  orderId: string;
}

const resultSectionTitle = (
  <>
    <span className={styles.resultTitleDesktop}>승인 정보</span>
    <span className={styles.resultTitleMobile}>요청 결과</span>
  </>
);

export default function MyOrderDetail({ orderId }: Props) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const [toast, setToast] = useState<{ text: string; variant: 'success' | 'error' } | null>(null);

  const { data: order, isPending, isError, error } = useQuery({
    queryKey: ['myOrder', orderId],
    queryFn: () => getMyOrder(orderId),
  });

  const { data: categoryTree } = useQuery({
    queryKey: ['categoryTree'],
    queryFn: getCategoryTree,
    enabled: Boolean(order),
    staleTime: 5 * 60 * 1000,
  });

  const cancelMut = useMutation({
    mutationFn: () => cancelOrder(orderId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['myOrders'] });
      void queryClient.invalidateQueries({ queryKey: ['myOrder', orderId] });
      setToast({ text: '요청이 성공적으로 취소되었습니다.', variant: 'success' });
      globalThis.setTimeout(() => { setToast(null); }, 2600);
    },
    onError: (err) => {
      setToast({
        text: err instanceof Error ? err.message : '취소에 실패했습니다.',
        variant: 'error',
      });
      globalThis.setTimeout(() => { setToast(null); }, 2600);
    },
  });

  const addToCartMut = useMutation({
    mutationFn: async () => {
      if (!order) throw new Error('주문 정보가 없습니다.');
      for (const receipt of order.receipts) {
        await addToCart(receipt.productId, receipt.quantity);
      }
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: cartItemsQueryKey });
      setToast({ text: '장바구니에 담았습니다.', variant: 'success' });
      globalThis.setTimeout(() => {
        setToast(null);
        router.push('/cart');
      }, 800);
    },
    onError: (err) => {
      setToast({
        text: err instanceof Error ? err.message : '장바구니 담기에 실패했습니다.',
        variant: 'error',
      });
      globalThis.setTimeout(() => { setToast(null); }, 2800);
    },
  });

  const orderTotal = useMemo(() => {
    if (!order) return 0;
    return getOrderTotalAmount(order);
  }, [order]);

  const renderCartButton = () => (
    <button
      type="button"
      className={styles.btnCart}
      disabled={addToCartMut.isPending || !order?.receipts.length}
      onClick={() => { addToCartMut.mutate(); }}
    >
      {addToCartMut.isPending ? (
        '담는 중...'
      ) : (
        <>
          <span className={styles.btnCartLabelDesktop}>장바구니에 다시 담기</span>
          <span className={styles.btnCartLabelMobile}>장바구니 담기</span>
        </>
      )}
    </button>
  );

  if (isPending) {
    return (
      <div className={styles.page}>
        <p className={styles.stateMessage}>불러오는 중...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className={styles.page}>
        <h1 className={styles.pageTitle}>구매 요청 내역</h1>
        <p className={styles.errorText} role="alert">
          {error instanceof Error ? error.message : '주문 내역을 찾을 수 없습니다.'}
        </p>
        <Link href="/my/order-list" className={styles.errorBackLink}>
          목록 보기
        </Link>
      </div>
    );
  }

  const requestDate = formatRegistrationDate(order.createdAt);
  const resultDate = formatRegistrationDate(order.updatedAt);
  const itemCount = order.receipts.length;
  const canCancel = isPendingStatus(order.status);
  const requesterName = user?.name ?? '';

  return (
    <div className={styles.page}>
      <h1 className={styles.pageTitle}>구매 요청 내역</h1>

      <div className={styles.layout}>
        <section className={styles.infoCol} aria-label="요청 및 승인 정보">
          <div className={styles.infoColInner}>
            <OrderDetailAccordion
              title="요청 정보"
              date={requestDate}
              defaultOpen
              collapsibleUntilDesktop
              leadingDate
              titleDivider
            >
              <ReadOnlyField label="요청인" value={requesterName} />
              <ReadOnlyField label="요청 메시지" value={order.requestMessage ?? ''} multiline />
            </OrderDetailAccordion>

            <OrderDetailAccordion
              title={resultSectionTitle}
              date={resultDate}
              defaultOpen
              collapsibleUntilDesktop
              leadingDate
              titleDivider
            >
              <ReadOnlyField label="담당자" value={order.approver ?? ''} />
              <ReadOnlyField label="상태" value={formatMyOrderResultStatus(order.status)} />
              <ReadOnlyField label="결과 메시지" value={order.adminMessage ?? ''} multiline />
            </OrderDetailAccordion>

            {canCancel ? (
              <div className={styles.pendingCancelWrap}>
                <button
                  type="button"
                  className={cancelBtn}
                  disabled={cancelMut.isPending}
                  onClick={() => {
                    if (
                      !globalThis.confirm(
                        '구매 요청을 취소할까요?\n구매 요청 취소 후에는 복구할 수 없습니다.',
                      )
                    ) {
                      return;
                    }
                    cancelMut.mutate();
                  }}
                >
                  {cancelMut.isPending ? '처리 중...' : '요청 취소'}
                </button>
              </div>
            ) : null}

            <div className={styles.infoCartBar}>{renderCartButton()}</div>
          </div>
        </section>

        <section className={styles.itemsCol} aria-label="요청 품목">
          <div className={styles.itemsColInner}>
            <h2 className={styles.itemsSectionTitle}>요청 품목</h2>
            <div className={styles.itemsBox}>
              <div className={styles.itemsScroll}>
                {order.receipts.map((product) => (
                  <OrderDetailProductRow
                    key={product.id}
                    product={product}
                    keepLastDivider
                    categoryLabel={
                      product.categoryId == null
                        ? ''
                        : formatCategoryLabel(categoryTree, product.categoryId)
                    }
                  />
                ))}
              </div>
            </div>
            <div className={styles.summaryRow}>
              <span className={styles.summaryLabel}>총 {itemCount}건</span>
              <span className={styles.summaryValue}>{formatPrice(orderTotal)}원</span>
            </div>

            <div className={styles.itemsActionBar}>
              <Link
                href="/my/order-list"
                className={`${styles.btnList} ${styles.itemsActionBarSlot}`}
              >
                목록 보기
              </Link>
              <div className={`${styles.btnCartInItemsCol} ${styles.itemsActionBarSlot}`}>
                {renderCartButton()}
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className={styles.mobileActionBar}>
        <Link href="/my/order-list" className={styles.btnList}>
          목록 보기
        </Link>
        {renderCartButton()}
      </div>

      {toast ? <Toast text={toast.text} variant={toast.variant} isVisible /> : null}
    </div>
  );
}
