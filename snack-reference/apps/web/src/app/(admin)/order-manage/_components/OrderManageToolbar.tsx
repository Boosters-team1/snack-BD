import OrderListSortSelect from '@/components/ui/OrderListSortSelect';
import type { OrderListOrderBy } from '@/types/orderManage.types';
import * as styles from '../orderManage.css';

interface Props {
  pageTitle: string;
  dateFrom: string;
  dateTo: string;
  onDateFromChange: (value: string) => void;
  onDateToChange: (value: string) => void;
  showSort: boolean;
  orderBy: OrderListOrderBy;
  onOrderByChange: (value: OrderListOrderBy) => void;
}

export default function OrderManageToolbar({
  pageTitle,
  dateFrom,
  dateTo,
  onDateFromChange,
  onDateToChange,
  showSort,
  orderBy,
  onOrderByChange,
}: Props) {
  return (
    <div className={styles.toolbar}>
      <h1 className={styles.pageTitle}>{pageTitle}</h1>
      <div className={styles.toolbarRight}>
        <div className={styles.dateFilterRow}>
          <input
            type="date"
            className={styles.dateInput}
            value={dateFrom}
            aria-label="요청기간 시작"
            onChange={(e) => {
              onDateFromChange(e.target.value);
            }}
          />
          <span className={styles.dateSep}>~</span>
          <input
            type="date"
            className={styles.dateInput}
            value={dateTo}
            aria-label="요청기간 종료"
            onChange={(e) => {
              onDateToChange(e.target.value);
            }}
          />
        </div>
        {showSort ? (
          <OrderListSortSelect
            className={styles.sortSelect}
            value={orderBy}
            onChange={onOrderByChange}
          />
        ) : null}
      </div>
    </div>
  );
}
