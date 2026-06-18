'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getCategoryTree } from '@/lib/api/product.api';
import { getAdminOrderDetail } from '@/lib/api/adminOrders.api';
import type { ApprovedOrderDetail } from '@/types/orderHistory.types';
import { formatCategoryLabel } from '@/lib/utils/formatCategoryLabel';
import OrderDetailAccordion from '@/app/(admin)/_shared/orderDetail/OrderDetailAccordion';
import OrderDetailProductRow from '@/app/(admin)/_shared/orderDetail/OrderDetailProductRow';
import ReadOnlyField from '@/app/(admin)/_shared/orderDetail/ReadOnlyField';
import { formatPrice } from '@/lib/utils/formatPrice';
import { formatRegistrationDate } from '@/lib/utils/formatRegistrationDate';
import * as styles from './orderHistoryDetail.css';

interface Props {
  orderId: string;
}

export default function OrderHistoryDetail({ orderId }: Props) {
  const { data: order, isPending, isError, error } = useQuery({
    queryKey: ['approvedOrderDetail', orderId],
    queryFn: () => getAdminOrderDetail<ApprovedOrderDetail>(orderId, 'approved'),
  });

  const { data: categoryTree } = useQuery({
    queryKey: ['categoryTree'],
    queryFn: getCategoryTree,
    enabled: Boolean(order),
    staleTime: 5 * 60 * 1000,
  });

  const orderTotal = useMemo(() => {
    if (!order) return 0;
    return order.productsPriceTotal + order.deliveryFee;
  }, [order]);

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
        <h1 className={styles.pageTitle}>구매 내역 상세</h1>
        <p className={styles.errorText} role="alert">
          {error instanceof Error ? error.message : '주문 내역을 찾을 수 없습니다.'}
        </p>
        <Link href="/order-history" className={styles.backLink}>
          목록으로 돌아가기
        </Link>
      </div>
    );
  }

  const requestDate = formatRegistrationDate(order.createdAt);
  const approvalDate = formatRegistrationDate(order.updatedAt);
  const itemCount = order.receipts.length;

  return (
    <div className={styles.page}>
      <h1 className={styles.pageTitle}>구매 내역 상세</h1>

      <div className={styles.layout}>
        <section className={styles.leftCol} aria-label="구매 품목">
          <div className={styles.leftColContent}>
            <h2 className={styles.itemsSectionTitle}>구매 품목</h2>
            <div className={styles.itemsBox}>
              <div className={styles.itemsScroll}>
                {order.receipts.map((product) => (
                  <OrderDetailProductRow
                    key={product.id}
                    product={product}
                    categoryLabel={
                      product.categoryId == null
                        ? ''
                        : formatCategoryLabel(categoryTree, product.categoryId)
                    }
                  />
                ))}
              </div>
              <div className={styles.summaryRow}>
                <span className={styles.summaryLabel}>총 {itemCount}건</span>
                <span className={styles.summaryValue}>{formatPrice(orderTotal)}원</span>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.rightCol} aria-label="요청 및 승인 정보">
          <div className={styles.rightColContent}>
            <OrderDetailAccordion title="요청 정보" date={requestDate} defaultOpen>
              <ReadOnlyField label="요청인" value={order.requester} />
              <ReadOnlyField label="요청 메시지" value={order.requestMessage ?? ''} multiline />
            </OrderDetailAccordion>

            <OrderDetailAccordion title="승인 정보" date={approvalDate} defaultOpen>
              <ReadOnlyField label="담당자" value={order.approver ?? ''} />
              <ReadOnlyField label="승인 메시지" value={order.adminMessage ?? ''} multiline />
            </OrderDetailAccordion>
          </div>
        </section>
      </div>
    </div>
  );
}
