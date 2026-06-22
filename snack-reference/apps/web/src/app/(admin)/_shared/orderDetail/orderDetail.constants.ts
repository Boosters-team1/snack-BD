/** 주문 관리·주문 내역 상세 — 데스크톱 구매 품목 카드 */
export const ORDER_DETAIL_ITEMS_BOX_W = 1041;

/** 데스크톱 2열 그리드 — 좌·우 열이 뷰포트에 맞춰 함께 축소 */
export const ORDER_DETAIL_DESKTOP_GRID_COLUMNS = 'minmax(0, 1.15fr) minmax(0, 1fr)';

/** 태블릿(744~1399px) 요청 품목 리스트 박스 고정 높이 */
export const ORDER_DETAIL_TABLET_ITEMS_BOX_H = 600;
export const ORDER_DETAIL_ITEMS_BOX_H = 582;
export const ORDER_DETAIL_ITEMS_BOX_PAD_Y = 44;

/** 주문 내역 상세: 합계 행 높이 포함 스크롤 계산 */
export const ORDER_DETAIL_SUMMARY_H = 56;

export const ORDER_DETAIL_ITEMS_VISIBLE = 3.5;

export function orderDetailItemsScrollH(options?: { includeSummary?: boolean }) {
  const summary = options?.includeSummary ? ORDER_DETAIL_SUMMARY_H + 16 : 8;
  return ORDER_DETAIL_ITEMS_BOX_H - ORDER_DETAIL_ITEMS_BOX_PAD_Y - summary;
}

export function orderDetailItemRowH(scrollH: number) {
  return Math.round(scrollH / ORDER_DETAIL_ITEMS_VISIBLE);
}
