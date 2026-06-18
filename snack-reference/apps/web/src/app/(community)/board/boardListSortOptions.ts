export type BoardListSort = 'latest' | 'likes' | 'comments';

export const BOARD_LIST_SORT_OPTIONS: readonly {
  label: string;
  value: BoardListSort;
}[] = [
  { label: '최근순', value: 'latest' },
  { label: '인기많은순', value: 'likes' },
  { label: '댓글많은순', value: 'comments' },
];
