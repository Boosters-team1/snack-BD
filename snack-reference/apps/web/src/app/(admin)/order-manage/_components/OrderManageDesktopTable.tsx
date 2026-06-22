import Link from 'next/link';
import clsx from 'clsx';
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
  detailBase: string;
  items: PendingOrderSummary[];
  showSelection: boolean;
  selectedIds: string[];
  allSelected: boolean;
  onToggleSelect: (id: string) => void;
  onToggleSelectAll: () => void;
  getItemActionProps: (item: PendingOrderSummary) => OrderManageItemActionHandlers;
}

export default function OrderManageDesktopTable({
  detailBase,
  items,
  showSelection,
  selectedIds,
  allSelected,
  onToggleSelect,
  onToggleSelectAll,
  getItemActionProps,
}: Props) {
  return (
    <div className={styles.desktopTable}>
      <div className={styles.labelBar}>
        <table className={styles.labelTable}>
          <colgroup>
            {showSelection ? <col className={styles.colCheck} /> : null}
            <col className={styles.colDate} />
            <col className={styles.colProduct} />
            <col className={styles.colAmount} />
            <col className={styles.colRequester} />
            <col className={styles.colRemark} />
          </colgroup>
          <thead>
            <tr>
              {showSelection ? (
                <th className={styles.thCenter} scope="col">
                  <input
                    type="checkbox"
                    className={styles.rowCheckbox}
                    checked={allSelected}
                    aria-label="전체 선택"
                    onChange={onToggleSelectAll}
                  />
                </th>
              ) : null}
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
                요청인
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
          {showSelection ? <col className={styles.colCheck} /> : null}
          <col className={styles.colDate} />
          <col className={styles.colProduct} />
          <col className={styles.colAmount} />
          <col className={styles.colRequester} />
          <col className={styles.colRemark} />
        </colgroup>
        <tbody>
          {items.map((item) => {
            const summary = getOrderProductSummary(item.receipts);
            const total = getOrderTotalAmount(item);
            return (
              <tr key={item.id} className={clsx(styles.bodyRow, styles.bodyRowDivider)}>
                {showSelection ? (
                  <td className={styles.tdCenter}>
                    <input
                      type="checkbox"
                      className={styles.rowCheckbox}
                      checked={selectedIds.includes(item.id)}
                      aria-label={`${summary.title} 선택`}
                      onChange={() => {
                        onToggleSelect(item.id);
                      }}
                    />
                  </td>
                ) : null}
                <td className={styles.tdDate}>{formatRegistrationDate(item.createdAt)}</td>
                <td className={styles.td}>
                  <Link href={`${detailBase}/${item.id}`} className={styles.productTitleLink}>
                    {summary.title}
                  </Link>
                  <p className={styles.productSub}>총 수량: {summary.totalQty}개</p>
                </td>
                <td className={styles.tdAmount}>{formatPrice(total)}원</td>
                <td className={styles.tdRequester}>{item.requester}</td>
                <td className={styles.tdRemark}>
                  <OrderManageItemActions
                    variant="desktop"
                    {...getItemActionProps(item)}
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
