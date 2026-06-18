import type { MyProductOrderBy } from '@/types/product.types';
import { SORT_OPTIONS } from '../productRegistrations.shared';
import * as styles from '../productRegistrations.css';

interface Props {
  orderBy: MyProductOrderBy;
  onOrderByChange: (value: MyProductOrderBy) => void;
}

export default function ProductRegistrationsToolbar({ orderBy, onOrderByChange }: Props) {
  return (
    <div className={styles.toolbar}>
      <h1 className={styles.pageTitle}>상품 등록 내역</h1>
      <select
        className={styles.sortSelect}
        value={orderBy}
        aria-label="정렬"
        onChange={(e) => {
          const v = e.target.value as MyProductOrderBy;
          if (SORT_OPTIONS.some((o) => o.value === v)) {
            onOrderByChange(v);
          }
        }}
      >
        {SORT_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}
