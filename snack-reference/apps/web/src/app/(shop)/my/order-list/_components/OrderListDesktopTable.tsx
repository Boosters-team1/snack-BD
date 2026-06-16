import Link from 'next/link';
import clsx from 'clsx';
import { formatPrice } from '@/lib/utils/formatPrice';
import { formatRegistrationDate } from '@/lib/utils/formatRegistrationDate';
import {
  formatOrderStatus,
  getOrderProductSummary,
  getOrderTotalAmount,
  isPendingStatus,
} from '@/lib/utils/orderDisplay';
import type { OrderStatus, OrderWithReceipts } from '@/types/order.types';
import OrderListRemarkCell, { orderListRemarkCellClass } from './OrderListRemarkCell';
import * as styles from '../orderList.css';

function statusClass(status: OrderStatus) {
  return isPendingStatus(status) ? styles.statusPending : styles.statusMuted;
}

interface Props {
  items: OrderWithReceipts[];
  isCancelPending: boolean;
  onCancel: (orderId: string, productTitle: string) => void;
}

export default function OrderListDesktopTable({
  items,
  isCancelPending,
  onCancel,
}: Props) {
  return (
    <div className={styles.desktopTable}>
      <div className={styles.labelBar}>
        <table className={styles.labelTable}>
          <colgroup>
            <col className={styles.colDate} />
            <col className={styles.colProduct} />
            <col className={styles.colAmount} />
            <col className={styles.colStatus} />
            <col className={styles.colRemark} />
          </colgroup>
          <thead>
            <tr>
              <th className={styles.th} scope="col">
                구매요청일
              </th>
              <th className={styles.th} scope="col">
                상품정보
              </th>
              <th className={styles.thRight} scope="col">
                주문 금액
              </th>
              <th className={styles.thCenter} scope="col">
                상태
              </th>
              <th className={styles.thCenter} scope="col">
                비고
              </th>
            </tr>
          </thead>
        </table>
      </div>

      <table className={styles.bodyTable}>
        <colgroup>
          <col className={styles.colDate} />
          <col className={styles.colProduct} />
          <col className={styles.colAmount} />
          <col className={styles.colStatus} />
          <col className={styles.colRemark} />
        </colgroup>
        <tbody>
          {items.map((item) => {
            const summary = getOrderProductSummary(item.receipts);
            const statusLabel = formatOrderStatus(item.status);
            const total = getOrderTotalAmount(item);
            return (
              <tr key={item.id} className={clsx(styles.bodyRow, styles.bodyRowDivider)}>
                <td className={styles.tdDate}>{formatRegistrationDate(item.createdAt)}</td>
                <td className={styles.td}>
                  <Link href={`/my/order-list/${item.id}`} className={styles.productTitleLink}>
                    {summary.title}
                  </Link>
                  <p className={styles.productSub}>총 수량: {summary.totalQty}개</p>
                </td>
                <td className={styles.tdAmount}>{formatPrice(total)}원</td>
                <td className={styles.tdStatus}>
                  <span className={statusClass(item.status)}>{statusLabel}</span>
                </td>
                <td className={orderListRemarkCellClass(item)}>
                  <OrderListRemarkCell
                    item={item}
                    productTitle={summary.title}
                    isCancelPending={isCancelPending}
                    onCancel={onCancel}
                  />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
