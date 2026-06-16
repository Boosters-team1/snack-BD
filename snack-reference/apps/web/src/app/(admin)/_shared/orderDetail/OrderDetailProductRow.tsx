import Image from 'next/image';
import clsx from 'clsx';
import { objectContain } from '@/styles/image.css';
import type { OrderReceipt } from '@/types/order.types';
import { formatPrice } from '@/lib/utils/formatPrice';
import * as styles from './orderDetailProductRow.css';

interface Props {
  product: OrderReceipt;
  categoryLabel?: string;
  /** 마지막 품목 아래에도 구분선 표시 */
  keepLastDivider?: boolean;
}

export default function OrderDetailProductRow({
  product,
  categoryLabel = '',
  keepLastDivider = false,
}: Props) {
  return (
    <article
      className={clsx(styles.itemRow, keepLastDivider ? styles.itemRowKeepLastDivider : undefined)}
    >
      <div className={styles.itemTop}>
        <div className={styles.itemLeft}>
          <div className={styles.itemThumb}>
            <Image
              src={product.imageUrl}
              alt=""
              fill
              sizes="56px"
              unoptimized
              className={objectContain}
            />
          </div>
          <div className={styles.itemTextStack}>
            {categoryLabel ? <p className={styles.itemCategory}>{categoryLabel}</p> : null}
            <p className={styles.itemName}>{product.productName}</p>
          </div>
        </div>
        <p className={styles.itemUnitPrice}>{formatPrice(product.price)}원</p>
      </div>
      <div className={styles.itemBottom}>
        <p className={styles.itemQty}>수량: {product.quantity}개</p>
        <p className={styles.itemSubtotal}>{formatPrice(product.price * product.quantity)}원</p>
      </div>
    </article>
  );
}
