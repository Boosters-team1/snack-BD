import Image from 'next/image';
import Link from 'next/link';
import type { MyProductListItem } from '@/types/product.types';
import { formatPrice } from '@/lib/utils/formatPrice';
import { formatRegistrationDate } from '@/lib/utils/formatRegistrationDate';
import { BREAKPOINT_TABLET_MIN_PX } from '@/styles/breakpoints';
import { objectContain } from '@/styles/image.css';
import { truncateLink } from '../productRegistrations.shared';
import ProductRegistrationsLinkIcon from './ProductRegistrationsLinkIcon';
import * as styles from '../productRegistrations.css';

interface Props {
  item: MyProductListItem;
}

export default function ProductRegistrationsMobileCard({ item }: Props) {
  return (
    <article className={styles.mobileCard}>
      <div className={styles.mobileSummary}>
        <div className={styles.mobileThumb}>
          <Image
            src={item.imageUrl}
            alt=""
            fill
            sizes={`(min-width: ${String(BREAKPOINT_TABLET_MIN_PX)}px) 64px, 56px`}
            unoptimized
            className={objectContain}
          />
        </div>
        <div className={styles.mobileProductBlock}>
          <Link href={`/products/${String(item.id)}`} className={styles.mobileProductNameLink}>
            {item.name}
          </Link>
          <p className={styles.mobileCategory}>{item.categoryLabel}</p>
        </div>
      </div>
      <div className={styles.mobileCardDivider} aria-hidden />
      <div className={styles.mobileDetails}>
        <div className={styles.mobileMetaRow}>
          <span className={styles.mobileMetaLabel}>등록일</span>
          <span className={styles.mobileMetaValue}>
            {formatRegistrationDate(item.createdAt)}
          </span>
        </div>
        <div className={styles.mobileMetaRow}>
          <span className={styles.mobileMetaLabel}>가격</span>
          <span className={styles.mobileMetaValue}>{formatPrice(item.price)}원</span>
        </div>
        <div className={styles.mobileMetaRow}>
          <span className={styles.mobileMetaLabel}>제품 링크</span>
          <span className={styles.mobileMetaValueLink}>
            <span className={styles.mobileLinkText}>{truncateLink(item.linkUrl, 14)}</span>
            <ProductRegistrationsLinkIcon href={item.linkUrl} />
          </span>
        </div>
      </div>
    </article>
  );
}
