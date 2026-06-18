import { formatPrice } from '@/lib/utils/formatPrice';
import * as styles from '../orderManage.css';

interface Props {
  selectedCount: number;
  selectedTotal: number;
  isActionPending: boolean;
  onBatchCancel: () => void;
  onBatchPay: () => void;
}

export default function OrderManageBatchBar({
  selectedCount,
  selectedTotal,
  isActionPending,
  onBatchCancel,
  onBatchPay,
}: Props) {
  return (
    <div className={styles.batchBar}>
      <span className={styles.batchBarSummary}>
        {selectedCount}건 선택 · {formatPrice(selectedTotal)}원
      </span>
      <div className={styles.batchBarActions}>
        <button
          type="button"
          className={styles.batchCancelBtn}
          disabled={selectedCount === 0 || isActionPending}
          onClick={onBatchCancel}
        >
          선택 승인 취소
        </button>
        <button
          type="button"
          className={styles.batchPayBtn}
          disabled={selectedCount === 0 || isActionPending}
          onClick={onBatchPay}
        >
          선택 결제
        </button>
      </div>
    </div>
  );
}
