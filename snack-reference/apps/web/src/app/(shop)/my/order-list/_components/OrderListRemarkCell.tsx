import type { OrderWithReceipts } from '@/types/order.types';
import { isPendingStatus, shouldShowAdminMessage } from '@/lib/utils/orderDisplay';
import * as styles from '../orderList.css';

interface Props {
  item: OrderWithReceipts;
  productTitle: string;
  isCancelPending: boolean;
  onCancel: (orderId: string, productTitle: string) => void;
}

export function orderListRemarkCellClass(item: OrderWithReceipts): string {
  if (shouldShowAdminMessage(item.status) && item.adminMessage?.trim()) {
    return styles.tdRemarkMessage;
  }
  return styles.tdRemark;
}

export default function OrderListRemarkCell({
  item,
  productTitle,
  isCancelPending,
  onCancel,
}: Props) {
  if (isPendingStatus(item.status)) {
    return (
      <button
        type="button"
        className={styles.cancelBtn}
        disabled={isCancelPending}
        onClick={() => {
          onCancel(item.id, productTitle);
        }}
      >
        요청 취소
      </button>
    );
  }

  if (shouldShowAdminMessage(item.status) && item.adminMessage?.trim()) {
    const message = item.adminMessage.trim();
    return (
      <p className={styles.remarkMessage} title={message}>
        {message}
      </p>
    );
  }

  return null;
}
