import OrderListSortSelect from '@/components/ui/OrderListSortSelect';
import type { OrderListOrderBy } from '@/types/orderManage.types';
import * as styles from '../orderList.css';

interface Props {
  showSort: boolean;
  orderBy: OrderListOrderBy;
  onOrderByChange: (value: OrderListOrderBy) => void;
}

export default function OrderListToolbar({ showSort, orderBy, onOrderByChange }: Props) {
  return (
    <div className={styles.toolbar}>
      <h1 className={styles.pageTitle}>구매 요청 내역</h1>
      {showSort ? (
        <OrderListSortSelect
          className={styles.sortSelect}
          value={orderBy}
          onChange={onOrderByChange}
        />
      ) : null}
    </div>
  );
}
