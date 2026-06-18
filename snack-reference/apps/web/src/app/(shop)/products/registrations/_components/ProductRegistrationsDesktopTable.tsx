import Image from 'next/image';
import Link from 'next/link';
import type { MyProductListItem } from '@/types/product.types';
import { formatPrice } from '@/lib/utils/formatPrice';
import { formatRegistrationDate } from '@/lib/utils/formatRegistrationDate';
import { BREAKPOINT_DESKTOP_MIN_PX } from '@/styles/breakpoints';
import { objectContain } from '@/styles/image.css';
import { truncateLink } from '../productRegistrations.shared';
import ProductRegistrationsLinkIcon from './ProductRegistrationsLinkIcon';
import * as styles from '../productRegistrations.css';

interface Props {
  items: MyProductListItem[];
}

export default function ProductRegistrationsDesktopTable({ items }: Props) {
  return (
    <div className={styles.registrationDesktop}>
      <div className={styles.labelBar}>
        <table className={styles.labelTable}>
          <colgroup>
            <col className={styles.colDate} />
            <col className={styles.colName} />
            <col className={styles.colCategory} />
            <col className={styles.colPrice} />
            <col className={styles.colLink} />
          </colgroup>
          <thead>
            <tr className={styles.theadRow}>
              <th className={styles.th} scope="col">
                등록일
              </th>
              <th className={styles.th} scope="col">
                상품명
              </th>
              <th className={styles.th} scope="col">
                카테고리
              </th>
              <th className={styles.thRight} scope="col">
                가격
              </th>
              <th className={styles.thRight} scope="col">
                제품 링크
              </th>
            </tr>
          </thead>
        </table>
      </div>

      <table className={styles.bodyTable}>
        <colgroup>
          <col className={styles.colDate} />
          <col className={styles.colName} />
          <col className={styles.colCategory} />
          <col className={styles.colPrice} />
          <col className={styles.colLink} />
        </colgroup>
        <tbody>
          {items.map((item) => (
            <tr key={item.id} className={styles.bodyRow}>
              <td className={styles.tdDate}>{formatRegistrationDate(item.createdAt)}</td>
              <td className={styles.tdName}>
                <div className={styles.productCell}>
                  <div className={styles.thumb}>
                    <Image
                      src={item.imageUrl}
                      alt=""
                      fill
                      sizes={`(min-width: ${String(BREAKPOINT_DESKTOP_MIN_PX)}px) 56px, 40px`}
                      unoptimized
                      className={objectContain}
                    />
                  </div>
                  <Link href={`/products/${String(item.id)}`} className={styles.productNameLink}>
                    {item.name}
                  </Link>
                </div>
              </td>
              <td className={styles.tdCategory}>{item.categoryLabel}</td>
              <td className={styles.tdRight}>{formatPrice(item.price)}원</td>
              <td className={styles.tdRight}>
                <div className={styles.linkCell}>
                  <span className={styles.linkText}>{truncateLink(item.linkUrl)}</span>
                  <ProductRegistrationsLinkIcon href={item.linkUrl} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
