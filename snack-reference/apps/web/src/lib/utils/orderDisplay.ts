import type { OrderReceipt, OrderStatus, OrderWithReceipts } from '@/types/order.types';
import type { PendingOrderDetail } from '@/types/orderManage.types';

export function formatOrderStatus(status: OrderStatus): string {
  switch (status) {
    case 'PENDING': {
      return '승인 대기';
    }
    case 'REJECTED': {
      return '구매 반려';
    }
    case 'APPROVED':
    case 'INSTANT_APPROVED': {
      return '승인 완료';
    }
    case 'CANCELED': {
      return '요청 취소';
    }
    default: {
      return status;
    }
  }
}

export function isPendingStatus(status: OrderStatus): boolean {
  return status === 'PENDING';
}

/** 구매 요청 상세 — 요청 결과 상태 */
export function formatMyOrderResultStatus(status: OrderStatus): string {
  switch (status) {
    case 'PENDING': {
      return '승인 대기';
    }
    case 'REJECTED': {
      return '구매 반려';
    }
    case 'APPROVED':
    case 'INSTANT_APPROVED': {
      return '구매 완료';
    }
    case 'CANCELED': {
      return '요청 취소';
    }
    default: {
      return status;
    }
  }
}

/** 승인·반려 완료 시 비고란에 관리자 메시지 표시 */
export function shouldShowAdminMessage(status: OrderStatus): boolean {
  return status === 'APPROVED' || status === 'INSTANT_APPROVED' || status === 'REJECTED';
}

export function getOrderProductSummary(receipts: OrderReceipt[]): {
  title: string;
  totalQty: number;
  thumbUrl: string | null;
} {
  const totalQty = receipts.reduce((sum, r) => sum + r.quantity, 0);
  if (receipts.length === 0) {
    return { title: '상품 없음', totalQty: 0, thumbUrl: null };
  }
  const title =
    receipts.length === 1
      ? receipts[0].productName
      : `${receipts[0].productName} 외 ${String(receipts.length - 1)}건`;
  return { title, totalQty, thumbUrl: receipts[0]?.imageUrl ?? null };
}

export function getOrderTotalAmount(item: {
  productsPriceTotal: number;
  deliveryFee: number;
}): number {
  return item.productsPriceTotal + item.deliveryFee;
}

export function toCheckoutOrderFromUnpaidDetail(detail: PendingOrderDetail): OrderWithReceipts {
  return {
    id: detail.id,
    userId: detail.userId,
    companyId: detail.companyId,
    productsPriceTotal: detail.productsPriceTotal,
    deliveryFee: detail.deliveryFee,
    createdAt: detail.createdAt,
    updatedAt: detail.updatedAt,
    status: detail.status === 'INSTANT_APPROVED' ? 'INSTANT_APPROVED' : 'APPROVED',
    requestMessage: detail.requestMessage,
    adminMessage: detail.adminMessage,
    approver: detail.approver,
    receipts: detail.receipts,
  };
}
