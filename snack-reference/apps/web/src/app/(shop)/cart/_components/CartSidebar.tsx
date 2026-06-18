import Link from 'next/link';
import { formatPrice } from '@/lib/utils/formatPrice';
import * as styles from '../cartPage.css';

interface Props {
  checkedCount: number;
  selectedProductTotal: number;
  deliveryFee: number;
  orderTotal: number;
  showRemainingBudget: boolean;
  isBudgetSummaryPending: boolean;
  remainingBudgetAmount: number;
  isPurchasePending: boolean;
  purchaseLabel: string;
  onPurchase: () => void;
}

export default function CartSidebar({
  checkedCount,
  selectedProductTotal,
  deliveryFee,
  orderTotal,
  showRemainingBudget,
  isBudgetSummaryPending,
  remainingBudgetAmount,
  isPurchasePending,
  purchaseLabel,
  onPurchase,
}: Props) {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.sidebarCard}>
        <div className={styles.summaryRow}>
          <span className={styles.summaryLabel}>총 주문 상품</span>
          <span className={styles.summaryValue}>{`${String(checkedCount)} 개`}</span>
        </div>
        <div className={styles.summaryRow}>
          <span className={styles.summaryLabel}>상품금액</span>
          <span className={styles.summaryValue}>{`${formatPrice(selectedProductTotal)}원`}</span>
        </div>
        <div className={styles.summaryRow}>
          <span className={styles.summaryLabel}>배송비</span>
          <span className={styles.summaryValue}>
            {checkedCount > 0 ? `${formatPrice(deliveryFee)}원` : '0원'}
          </span>
        </div>
        <div className={styles.summaryRowLast}>
          <span className={styles.summaryTotalLabel}>총 주문금액</span>
          <span className={styles.summaryTotalValue}>{`${formatPrice(orderTotal)}원`}</span>
        </div>
        {showRemainingBudget ? (
          <div className={styles.summaryBudgetRow}>
            <span>남은 예산 금액</span>
            <span className={styles.summaryBudgetValue}>
              {isBudgetSummaryPending ? '…' : `${formatPrice(remainingBudgetAmount)}원`}
            </span>
          </div>
        ) : null}
        <div className={styles.sidebarActions}>
          <Link href="/products" className={styles.btnContinue}>
            계속 쇼핑하기
          </Link>
          <button
            type="button"
            className={styles.btnPurchase}
            onClick={onPurchase}
            disabled={isPurchasePending}
          >
            {isPurchasePending ? '요청 중…' : purchaseLabel}
          </button>
        </div>
      </div>
    </aside>
  );
}
