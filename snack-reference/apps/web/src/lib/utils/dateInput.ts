/** `<input type="date">` value (`YYYY-MM-DD`) */
export function toDateInputValue(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${String(y)}-${m}-${d}`;
}

/** 구매요청 관리 기본 조회: 전월 1일 ~ 오늘 */
export function getDefaultOrderManageDateRange(): { from: string; to: string } {
  const today = new Date();
  const previousMonthStart = new Date(today.getFullYear(), today.getMonth() - 1, 1);
  return {
    from: toDateInputValue(previousMonthStart),
    to: toDateInputValue(today),
  };
}
