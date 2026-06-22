import OrderEmptyIllustration from '@/components/order/OrderEmptyIllustration';
import * as styles from '../orderManage.css';

interface Props {
  title: string;
  subtitle: string;
}

export default function OrderManageEmptyState({ title, subtitle }: Props) {
  return (
    <OrderEmptyIllustration
      title={title}
      subtitle={subtitle}
      classNames={{
        wrap: styles.emptyWrap,
        artBlock: styles.emptyArtBlock,
        illustration: styles.emptyIllustration,
        title: styles.emptyTitle,
        subtitle: styles.emptySub,
      }}
    />
  );
}
