import Link from 'next/link';
import clsx from 'clsx';
import { formatRegistrationDate } from '@/lib/utils/formatRegistrationDate';
import { formatWon } from '@/lib/utils/formatWon';
import { getOrderProductSummary, getOrderTotalAmount } from '@/lib/utils/orderDisplay';
import type { ApprovedOrderSummary } from '@/types/orderHistory.types';
import OrderHistoryRequester from './OrderHistoryRequester';
import * as tableStyles from '../styles/orderHistoryTable.css';

interface Props {
  items: ApprovedOrderSummary[];
}

export default function OrderHistoryTable({ items }: Props) {
  return (
    <div className={tableStyles.desktopTable}>
      <div className={tableStyles.labelBar}>
        <table className={tableStyles.labelTable}>
          <colgroup>
            <col className={tableStyles.colApproval} />
            <col className={tableStyles.colProduct} />
            <col className={tableStyles.colAmount} />
            <col className={tableStyles.colRequester} />
            <col className={tableStyles.colManager} />
            <col className={tableStyles.colRequest} />
          </colgroup>
          <thead>
            <tr>
              <th className={tableStyles.th} scope="col">
                구매승인일
              </th>
              <th className={tableStyles.th} scope="col">
                상품정보
              </th>
              <th className={tableStyles.thAmount} scope="col">
                주문 금액
              </th>
              <th className={tableStyles.thRequester} scope="col">
                요청인
              </th>
              <th className={tableStyles.th} scope="col">
                담당자
              </th>
              <th className={tableStyles.th} scope="col">
                구매요청일
              </th>
            </tr>
          </thead>
        </table>
      </div>

      <table className={tableStyles.bodyTable}>
        <colgroup>
          <col className={tableStyles.colApproval} />
          <col className={tableStyles.colProduct} />
          <col className={tableStyles.colAmount} />
          <col className={tableStyles.colRequester} />
          <col className={tableStyles.colManager} />
          <col className={tableStyles.colRequest} />
        </colgroup>
        <tbody>
          {items.map((item) => {
            const summary = getOrderProductSummary(item.receipts);
            const total = getOrderTotalAmount(item);
            return (
              <tr key={item.id} className={clsx(tableStyles.bodyRow, tableStyles.bodyRowDivider)}>
                <td className={tableStyles.tdDate}>{formatRegistrationDate(item.updatedAt)}</td>
                <td className={tableStyles.td}>
                  <Link href={`/order-history/${item.id}`} className={tableStyles.productTitleLink}>
                    {summary.title}
                  </Link>
                  <p className={tableStyles.productSub}>총 수량: {summary.totalQty}개</p>
                </td>
                <td className={tableStyles.tdAmount}>{formatWon(total)}</td>
                <td className={tableStyles.tdRequester}>
                  <OrderHistoryRequester item={item} />
                </td>
                <td className={tableStyles.tdPerson}>{item.approver ?? '-'}</td>
                <td className={tableStyles.tdDate}>{formatRegistrationDate(item.createdAt)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
