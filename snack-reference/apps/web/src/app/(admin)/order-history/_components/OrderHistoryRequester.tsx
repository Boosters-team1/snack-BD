import type { ApprovedOrderSummary } from '@/types/orderHistory.types';
import * as tableStyles from '../styles/orderHistoryTable.css';

interface Props {
  item: ApprovedOrderSummary;
  showInstantBadge?: boolean;
}

export default function OrderHistoryRequester({ item, showInstantBadge = true }: Props) {
  return (
    <span className={tableStyles.requesterCell}>
      <span>{item.requester}</span>
      {showInstantBadge && item.status === 'INSTANT_APPROVED' ? (
        <span className={tableStyles.instantBadge}>즉시 구매</span>
      ) : null}
    </span>
  );
}
