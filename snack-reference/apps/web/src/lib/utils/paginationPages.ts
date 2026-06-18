/** 페이지 번호 + 생략 표시 (1 … 5 … 9) */

export interface GetPaginationPagesOptions {
  /**
   * 앞·뒤 구간에 붙여 보일 연속 페이지 수
   * - 데스크톱: 5 (1 2 3 4 5 … 9)
   * - 태블릿·모바일: 3 (1 2 3 … 9)
   */
  edgeCount?: number;
}

export function getPaginationPages(
  current: number,
  total: number,
  options?: GetPaginationPagesOptions,
): (number | 'ellipsis')[] {
  const edgeCount = options?.edgeCount ?? 5;

  if (total <= 1) return [1];
  if (total <= edgeCount + 2) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const leadingEnd = edgeCount - 1;
  if (current <= leadingEnd) {
    return [
      ...Array.from({ length: edgeCount }, (_, i) => i + 1),
      'ellipsis',
      total,
    ];
  }

  const trailingStart = total - (edgeCount - 2);
  if (current >= trailingStart) {
    return [
      1,
      'ellipsis',
      ...Array.from({ length: edgeCount }, (_, i) => total - edgeCount + 1 + i),
    ];
  }

  return [1, 'ellipsis', current - 1, current, current + 1, 'ellipsis', total];
}
