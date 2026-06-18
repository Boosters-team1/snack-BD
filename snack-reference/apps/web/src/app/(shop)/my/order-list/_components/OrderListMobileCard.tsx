import Image from 'next/image';
import Link from 'next/link';
import clsx from 'clsx';
import { objectContain } from '@/styles/image.css';
import { formatPrice } from '@/lib/utils/formatPrice';
import { formatRegistrationDate } from '@/lib/utils/formatRegistrationDate';
import {
  formatOrderStatus,
  getOrderProductSummary,
  getOrderTotalAmount,
  isPendingStatus,
  shouldShowAdminMessage,
} from '@/lib/utils/orderDisplay';
import type { OrderStatus, OrderWithReceipts } from '@/types/order.types';
import * as styles from '../orderList.css';

function statusClass(status: OrderStatus) {
  return isPendingStatus(status) ? styles.statusPending : styles.statusMuted;
}

interface Props {
  item: OrderWithReceipts;
  showDivider: boolean;
  isCancelPending: boolean;
  onCancel: (orderId: string, productTitle: string) => void;
}

export default function OrderListMobileCard({
  item,
  showDivider,
  isCancelPending,
  onCancel,
}: Props) {
  const summary = getOrderProductSummary(item.receipts);
  const statusLabel = formatOrderStatus(item.status);
  const total = getOrderTotalAmount(item);

  return (
    <article
      className={clsx(styles.cardItem, showDivider ? styles.cardItemDivider : undefined)}
    >
      <div className={styles.mobileTopRow}>
        {summary.thumbUrl ? (
          <div className={styles.thumb}>
            <Image
              src={summary.thumbUrl}
              alt=""
              fill
              sizes="72px"
              unoptimized
              className={objectContain}
            />
          </div>
        ) : null}
        <div className={styles.mobileProductBlock}>
          <Link href={`/my/order-list/${item.id}`} className={styles.mobileProductTitleLink}>
            {summary.title}
          </Link>
          <p className={styles.mobileProductSub}>총 수량: {summary.totalQty}개</p>
        </div>
        {isPendingStatus(item.status) ? (
          <div className={styles.mobileCancelWrap}>
            <button
              type="button"
              className={styles.mobileCancelBtn}
              disabled={isCancelPending}
              onClick={() => {
                onCancel(item.id, summary.title);
              }}
            >
              요청 취소
            </button>
          </div>
        ) : null}
      </div>
      <div className={styles.mobileMetaRowAmount}>
        <span className={styles.mobileMetaAmountLabel}>주문금액</span>
        <span className={styles.mobileMetaAmountValue}>{formatPrice(total)}원</span>
      </div>
      <div className={styles.mobileMetaRow}>
        <span className={styles.mobileMetaLabel}>구매요청일</span>
        <span className={styles.mobileMetaValueMuted}>
          {formatRegistrationDate(item.createdAt)}
        </span>
      </div>
      <div className={styles.mobileMetaRow}>
        <span className={styles.mobileMetaLabel}>상태</span>
        <span className={clsx(styles.mobileMetaValueMuted, statusClass(item.status))}>
          {statusLabel}
        </span>
      </div>
      {shouldShowAdminMessage(item.status) && item.adminMessage?.trim() ? (
        <div className={styles.mobileRemarkRow}>
          <span className={styles.mobileMetaLabel}>비고</span>
          <span className={styles.mobileRemarkValue} title={item.adminMessage.trim()}>
            {item.adminMessage.trim()}
          </span>
        </div>
      ) : null}
    </article>
  );
}
