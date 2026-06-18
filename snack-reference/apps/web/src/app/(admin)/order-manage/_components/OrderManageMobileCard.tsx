import Image from 'next/image';
import Link from 'next/link';
import clsx from 'clsx';
import { objectContain } from '@/styles/image.css';
import { formatPrice } from '@/lib/utils/formatPrice';
import { formatRegistrationDate } from '@/lib/utils/formatRegistrationDate';
import {
  getOrderProductSummary,
  getOrderTotalAmount,
} from '@/lib/utils/orderDisplay';
import type { PendingOrderSummary } from '@/types/orderManage.types';
import OrderManageItemActions, {
  type OrderManageItemActionHandlers,
} from './OrderManageItemActions';
import * as styles from '../orderManage.css';

interface Props {
  item: PendingOrderSummary;
  detailBase: string;
  showDivider: boolean;
  showSelection: boolean;
  isSelected: boolean;
  onToggleSelect: (id: string) => void;
  itemActionProps: OrderManageItemActionHandlers;
}

export default function OrderManageMobileCard({
  item,
  detailBase,
  showDivider,
  showSelection,
  isSelected,
  onToggleSelect,
  itemActionProps,
}: Props) {
  const summary = getOrderProductSummary(item.receipts);
  const total = getOrderTotalAmount(item);

  return (
    <article
      className={clsx(styles.cardItem, showDivider ? styles.cardItemDivider : undefined)}
    >
      <div className={styles.mobileTopRow}>
        {showSelection ? (
          <input
            type="checkbox"
            className={styles.rowCheckbox}
            checked={isSelected}
            aria-label={`${summary.title} 선택`}
            onChange={() => {
              onToggleSelect(item.id);
            }}
          />
        ) : null}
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
          <Link href={`${detailBase}/${item.id}`} className={styles.mobileProductTitleLink}>
            {summary.title}
          </Link>
          <p className={styles.mobileProductSub}>총 수량: {summary.totalQty}개</p>
        </div>
        <OrderManageItemActions variant="mobile" {...itemActionProps} />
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
        <span className={styles.mobileMetaLabel}>요청인</span>
        <span className={styles.mobileMetaValueMuted}>{item.requester}</span>
      </div>
    </article>
  );
}
