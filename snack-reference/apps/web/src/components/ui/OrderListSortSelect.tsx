'use client';

import { ORDER_LIST_SORT_OPTIONS } from './orderListSortOptions';
import type { OrderListOrderBy } from '@/types/order.types';

interface Props {
  className: string;
  value: OrderListOrderBy;
  onChange: (value: OrderListOrderBy) => void;
}

export default function OrderListSortSelect({ className, value, onChange }: Props) {
  return (
    <select
      className={className}
      value={value}
      aria-label="정렬"
      onChange={(e) => {
        const v = e.target.value as OrderListOrderBy;
        if (ORDER_LIST_SORT_OPTIONS.some((o) => o.value === v)) {
          onChange(v);
        }
      }}
    >
      {ORDER_LIST_SORT_OPTIONS.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}
