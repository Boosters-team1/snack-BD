'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import Toast from '@/components/ui/Toast';
import { getCategoryTree } from '@/lib/api/product.api';
import { getAdminOrderDetail } from '@/lib/api/adminOrders.api';
import { updateAdminOrderStatus } from '@/lib/api/orderManage.api';
import type { PendingOrderDetail } from '@/types/orderManage.types';
import { formatCategoryLabel } from '@/lib/utils/formatCategoryLabel';
import OrderDetailAccordion from '@/app/(admin)/_shared/orderDetail/OrderDetailAccordion';
import OrderDetailProductRow from '@/app/(admin)/_shared/orderDetail/OrderDetailProductRow';
import ReadOnlyField from '@/app/(admin)/_shared/orderDetail/ReadOnlyField';
import { useCheckoutStore } from '@/lib/payment/checkoutStore';
import { formatPrice } from '@/lib/utils/formatPrice';
import { formatRegistrationDate } from '@/lib/utils/formatRegistrationDate';
import { toCheckoutOrderFromUnpaidDetail } from '@/lib/utils/orderDisplay';
import OrderManageModal, {
  type OrderManageModalMode,
} from '../_components/OrderManageModal';
import * as styles from './orderManageDetail.css';

interface Props {
  orderId: string;
  mode?: 'pending' | 'payment';
}

export default function OrderManageDetail({ orderId, mode = 'pending' }: Props) {
  const isPayment = mode === 'payment';
  const router = useRouter();
  const queryClient = useQueryClient();
  const setOrder = useCheckoutStore((s) => s.setOrder);
  const [toast, setToast] = useState<{ text: string; variant: 'success' | 'error' } | null>(null);
  const [actionModal, setActionModal] = useState<OrderManageModalMode | null>(null);

  const { data: order, isPending, isError, error } = useQuery({
    queryKey: [isPayment ? 'unpaidOrderDetail' : 'pendingOrderDetail', orderId],
    queryFn: () =>
      getAdminOrderDetail<PendingOrderDetail>(orderId, isPayment ? 'unpaid' : 'pending'),
  });

  const { data: categoryTree } = useQuery({
    queryKey: ['categoryTree'],
    queryFn: getCategoryTree,
    staleTime: 5 * 60 * 1000,
  });

  const orderTotal = useMemo(() => {
    if (!order) return 0;
    return order.productsPriceTotal + order.deliveryFee;
  }, [order]);

  const currentMonthExpense = order?.budget.currentMonthExpense ?? 0;
  const remainingBudget = order
    ? order.budget.currentMonthBudget - order.budget.currentMonthExpense
    : 0;
  const budgetAfterPurchase = remainingBudget - orderTotal;
  const awaitingPayment = isPayment;
  const listHref = isPayment ? '/order-manage/payment' : '/order-manage';

  const goToCheckout = () => {
    if (!order) return;
    setOrder(toCheckoutOrderFromUnpaidDetail(order), order.adminMessage);
    router.push('/checkout');
  };

  const statusMut = useMutation({
    mutationFn: updateAdminOrderStatus,
    onSuccess: (_data, variables) => {
      setActionModal(null);
      void queryClient.invalidateQueries({ queryKey: ['pendingOrders'] });
      void queryClient.invalidateQueries({ queryKey: ['unpaidOrders'] });
      void queryClient.invalidateQueries({ queryKey: ['budgetSummary'] });
      void queryClient.invalidateQueries({ queryKey: ['pendingOrderDetail', orderId] });
      if (variables.status === 'REJECTED') {
        router.push(listHref);
      } else {
        setToast({ text: '구매 요청이 승인되었습니다.', variant: 'success' });
        globalThis.setTimeout(() => { setToast(null); }, 2600);
        router.push(listHref);
      }
    },
    onError: (err) => {
      setToast({
        text: err instanceof Error ? err.message : '처리에 실패했습니다.',
        variant: 'error',
      });
      globalThis.setTimeout(() => { setToast(null); }, 2600);
    },
  });

  const openApproveModal = () => {
    if (budgetAfterPurchase < 0) {
      setToast({ text: '예산이 부족합니다.', variant: 'error' });
      globalThis.setTimeout(() => { setToast(null); }, 2600);
      return;
    }
    setActionModal('approve');
  };

  const openRejectModal = () => {
    setActionModal('reject');
  };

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
        <h1 className={styles.pageTitle}>구매 요청 상세</h1>
        <p className={styles.errorText} role="alert">
          {error instanceof Error ? error.message : '주문 내역을 찾을 수 없습니다.'}
        </p>
        <Link href={listHref} className={styles.backLink}>
          목록으로 돌아가기
        </Link>
      </div>
    );
  }

  const requestDate = formatRegistrationDate(order.createdAt);
  const itemCount = order.receipts.length;

  const rejectButton = (className: string) => (
    <button
      type="button"
      className={className}
      disabled={statusMut.isPending}
      onClick={openRejectModal}
    >
      {statusMut.isPending ? '처리 중...' : '요청 반려'}
    </button>
  );

  const approveButton = (className: string) => (
    <button
      type="button"
      className={className}
      disabled={statusMut.isPending || budgetAfterPurchase < 0}
      onClick={openApproveModal}
    >
      {statusMut.isPending ? '처리 중...' : '승인하기'}
    </button>
  );

  const payButton = (className: string) => (
    <button type="button" className={className} onClick={goToCheckout}>
      결제
    </button>
  );

  return (
    <div className={styles.page}>
      <h1 className={styles.pageTitle}>구매 요청 상세</h1>

      <div className={styles.layout}>
        <section className={styles.leftCol} aria-label="요청 품목">
          <div className={styles.leftColContent}>
            <h2 className={styles.itemsSectionTitle}>요청 품목</h2>
            <div className={styles.itemsPanel}>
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
            </div>
          </div>

          {awaitingPayment ? null : (
            <div className={styles.tabletRejectActions}>{rejectButton(styles.btnReject)}</div>
          )}

          <div className={styles.desktopActionsRow} aria-label="요청 처리">
            {awaitingPayment ? (
              payButton(styles.btnPay)
            ) : (
              <>
                {rejectButton(styles.desktopBtnReject)}
                {approveButton(styles.desktopBtnApprove)}
              </>
            )}
          </div>
        </section>

        <section className={styles.rightCol} aria-label="요청 및 예산 정보">
          <div className={styles.rightColContent}>
            <OrderDetailAccordion title="요청 정보" date={requestDate} defaultOpen>
              <ReadOnlyField label="요청인" value={order.requester} />
              <ReadOnlyField label="요청 메시지" value={order.requestMessage ?? ''} multiline />
            </OrderDetailAccordion>

            <OrderDetailAccordion title="예산 정보" defaultOpen>
              <ReadOnlyField
                label="이번 달 지출액"
                value={`${formatPrice(currentMonthExpense)}원`}
              />
              <ReadOnlyField
                label="이번 달 남은 예산"
                value={`${formatPrice(remainingBudget)}원`}
              />
              <ReadOnlyField
                label="구매 후 예산"
                value={`${formatPrice(budgetAfterPurchase)}원`}
              />
            </OrderDetailAccordion>
          </div>

          <div className={styles.tabletApproveActions}>
            {awaitingPayment ? payButton(styles.btnPay) : approveButton(styles.btnApprove)}
          </div>
        </section>

        <footer className={styles.mobileFooter} aria-label="요청 처리">
          {awaitingPayment ? (
            payButton(styles.btnPay)
          ) : (
            <>
              {rejectButton(styles.btnReject)}
              {approveButton(styles.btnApprove)}
            </>
          )}
        </footer>
      </div>

      <OrderManageModal
        open={actionModal !== null}
        type={actionModal ?? 'approve'}
        order={order}
        isLoading={false}
        loadError={null}
        isSubmitting={statusMut.isPending}
        onClose={() => {
          setActionModal(null);
        }}
        onConfirm={(adminMessage) => {
          if (!actionModal) return;

          if (actionModal === 'reject') {
            statusMut.mutate({
              orderId,
              status: 'REJECTED',
              adminMessage: adminMessage.trim() || undefined,
            });
            return;
          }

          const total = order.productsPriceTotal + order.deliveryFee;
          const remaining =
            order.budget.currentMonthBudget - order.budget.currentMonthExpense - total;

          if (remaining < 0) {
            setToast({ text: '예산이 부족합니다.', variant: 'error' });
            globalThis.setTimeout(() => { setToast(null); }, 2600);
            return;
          }

          statusMut.mutate({
            orderId,
            status: 'APPROVED',
            adminMessage: adminMessage.trim() || undefined,
          });
        }}
      />

      {toast ? <Toast text={toast.text} variant={toast.variant} isVisible /> : null}
    </div>
  );
}
