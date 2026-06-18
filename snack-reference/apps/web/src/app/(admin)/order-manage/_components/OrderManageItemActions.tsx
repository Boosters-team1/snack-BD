import * as styles from '../orderManage.css';

export type OrderManageItemActionsVariant = 'desktop' | 'mobile';
export type OrderManageMode = 'pending' | 'payment';

export interface OrderManageItemActionHandlers {
  mode: OrderManageMode;
  isStatusPending: boolean;
  isPaymentActionPending: boolean;
  onReject: () => void;
  onApprove: () => void;
  onCancelApproval: () => void;
  onPay: () => void;
}

interface Props extends OrderManageItemActionHandlers {
  variant: OrderManageItemActionsVariant;
}

export default function OrderManageItemActions({
  variant,
  mode,
  isStatusPending,
  isPaymentActionPending,
  onReject,
  onApprove,
  onCancelApproval,
  onPay,
}: Props) {
  const isPayment = mode === 'payment';

  if (variant === 'desktop') {
    if (isPayment) {
      return (
        <div className={styles.tdActions}>
          <button
            type="button"
            className={styles.cancelApprovalBtn}
            disabled={isPaymentActionPending}
            onClick={onCancelApproval}
          >
            승인취소
          </button>
          <button
            type="button"
            className={styles.payBtn}
            disabled={isPaymentActionPending}
            onClick={onPay}
          >
            결제
          </button>
        </div>
      );
    }

    return (
      <div className={styles.tdActions}>
        <button
          type="button"
          className={styles.rejectBtn}
          disabled={isStatusPending}
          onClick={onReject}
        >
          반려
        </button>
        <button
          type="button"
          className={styles.approveBtn}
          disabled={isStatusPending}
          onClick={onApprove}
        >
          승인
        </button>
      </div>
    );
  }

  if (isPayment) {
    return (
      <div className={styles.mobileActionsWrap}>
        <button
          type="button"
          className={styles.mobileCancelApprovalBtn}
          disabled={isPaymentActionPending}
          onClick={onCancelApproval}
        >
          승인취소
        </button>
        <button
          type="button"
          className={styles.mobilePayBtn}
          disabled={isPaymentActionPending}
          onClick={onPay}
        >
          결제
        </button>
      </div>
    );
  }

  return (
    <div className={styles.mobileActionsWrap}>
      <button
        type="button"
        className={styles.mobileRejectBtn}
        disabled={isStatusPending}
        onClick={onReject}
      >
        반려
      </button>
      <button
        type="button"
        className={styles.mobileApproveBtn}
        disabled={isStatusPending}
        onClick={onApprove}
      >
        승인
      </button>
    </div>
  );
}
