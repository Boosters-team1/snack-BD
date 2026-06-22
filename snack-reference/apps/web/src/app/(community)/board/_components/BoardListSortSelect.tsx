'use client';

import { BOARD_LIST_SORT_OPTIONS, type BoardListSort } from '../boardListSortOptions';

interface Props {
  className: string;
  value: BoardListSort;
  onChange: (value: BoardListSort) => void;
}

export default function BoardListSortSelect({ className, value, onChange }: Props) {
  return (
    <select
      className={className}
      value={value}
      aria-label="정렬"
      onChange={(e) => {
        const v = e.target.value as BoardListSort;
        if (BOARD_LIST_SORT_OPTIONS.some((o) => o.value === v)) {
          onChange(v);
        }
      }}
    >
      {BOARD_LIST_SORT_OPTIONS.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}
