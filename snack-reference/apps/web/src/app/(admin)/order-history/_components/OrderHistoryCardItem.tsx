import Image from 'next/image';
import Link from 'next/link';
import clsx from 'clsx';
import { objectContain } from '@/styles/image.css';
import { formatRegistrationDate } from '@/lib/utils/formatRegistrationDate';
import { formatWon } from '@/lib/utils/formatWon';
import { getOrderProductSummary, getOrderTotalAmount } from '@/lib/utils/orderDisplay';
import type { ApprovedOrderSummary } from '@/types/orderHistory.types';
import OrderHistoryRequester from './OrderHistoryRequester';
import * as tableStyles from '../styles/orderHistoryTable.css';

interface Props {
  item: ApprovedOrderSummary;
}

export default function OrderHistoryCardItem({ item }: Props) {
  const summary = getOrderProductSummary(item.receipts);
  const total = getOrderTotalAmount(item);

  return (
    <article className={clsx(tableStyles.cardItem, tableStyles.cardItemDivider)}>
      <div className={tableStyles.cardTopRow}>
        <span className={tableStyles.cardDateMuted}>{formatRegistrationDate(item.updatedAt)}</span>
        <span className={tableStyles.cardDateMuted}>{formatRegistrationDate(item.createdAt)}</span>
      </div>

      <div className={tableStyles.cardMainRow}>
        {summary.thumbUrl ? (
          <div className={tableStyles.thumb}>
            <Image
              src={summary.thumbUrl}
              alt=""
              fill
              sizes="64px"
              unoptimized
              className={objectContain}
            />
          </div>
        ) : null}
        <div className={tableStyles.cardProductBlock}>
          <Link href={`/order-history/${item.id}`} className={tableStyles.cardProductTitleLink}>
            {summary.title}
          </Link>
          <p className={tableStyles.cardProductSub}>총 수량: {summary.totalQty}개</p>
        </div>
      </div>

      <div className={tableStyles.cardMetaRow}>
        <span className={tableStyles.cardMetaLabel}>주문금액</span>
        <span className={tableStyles.cardMetaValue}>{formatWon(total)}</span>
      </div>
      <div className={tableStyles.cardMetaRow}>
        <span className={tableStyles.cardMetaLabel}>구매승인일</span>
        <span className={tableStyles.cardMetaValueMuted}>{formatRegistrationDate(item.updatedAt)}</span>
      </div>
      <div className={tableStyles.cardMetaRow}>
        <span className={tableStyles.cardMetaLabel}>구매요청일</span>
        <span className={tableStyles.cardMetaValueMuted}>{formatRegistrationDate(item.createdAt)}</span>
      </div>
      <div className={tableStyles.cardMetaRow}>
        <span className={tableStyles.cardMetaLabel}>요청인</span>
        <span className={tableStyles.cardRequesterRow}>
          <OrderHistoryRequester item={item} />
        </span>
      </div>
      <div className={tableStyles.cardMetaRow}>
        <span className={tableStyles.cardMetaLabel}>담당자</span>
        <span className={tableStyles.cardMetaValueMuted}>{item.approver ?? '-'}</span>
      </div>
    </article>
  );
}
