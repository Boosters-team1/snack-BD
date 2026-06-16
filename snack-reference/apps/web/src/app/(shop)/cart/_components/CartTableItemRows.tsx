'use client';

import Image from 'next/image';
import Link from 'next/link';
import clsx from 'clsx';
import QuantityStepper from '@/app/(shop)/_components/QuantityStepper';
import { objectContain } from '@/styles/image.css';
import { formatPrice } from '@/lib/utils/formatPrice';
import type { CartLine } from '@/types/cart.types';
import { BREAKPOINT_MOBILE_MAX_PX } from '@/styles/breakpoints';
import { cartDesktopRowLast, rowCheckbox } from '../styles/cartPageTable.css';
import * as styles from './CartTableItemRows.css';

const IMAGE_SIZES = `(max-width: ${String(BREAKPOINT_MOBILE_MAX_PX)}px) 56px, 80px`;

export interface CartTableItemRowsProps {
  item: CartLine;
  lineTotal: number;
  isLast: boolean;
  isChecked: boolean;
  onToggleChecked: (checked: boolean) => void;
  userRole?: string;
  deliveryFee: number;
  onInstantRequest: () => void;
  onDeleteLine: () => void;
  onQuantityChange: (quantity: number) => void;
  qtyDisabled: boolean;
  deleteDisabled: boolean;
  purchaseDisabled: boolean;
}

function CartItemMobileCardRow({
  item,
  lineTotal,
  isLast,
  isChecked,
  onToggleChecked,
  userRole,
  deliveryFee,
  onInstantRequest,
  onDeleteLine,
  onQuantityChange,
  qtyDisabled,
  deleteDisabled,
  purchaseDisabled,
}: CartTableItemRowsProps) {
  const instantLabel = userRole === 'USER' ? '즉시 요청' : '즉시 구매';

  return (
    <tr className={styles.cartRowMobile}>
      <td className={clsx(styles.mobileCartCardTd, isLast && styles.mobileCartCardTdLast)} colSpan={5}>
        <div className={styles.mobileCartCard}>
          <div className={styles.mobileCartToolbar}>
            <input
              type="checkbox"
              className={rowCheckbox}
              checked={isChecked}
              onChange={(e) => {
                onToggleChecked(e.target.checked);
              }}
              aria-label={`${item.product.name} 선택`}
            />
            <button
              type="button"
              className={styles.mobileRemoveBtn}
              aria-label={`${item.product.name} 삭제`}
              onClick={onDeleteLine}
              disabled={deleteDisabled}
            >
              ×
            </button>
          </div>
          <div className={styles.mobileCartBody}>
            <Link
              href={`/products/${String(item.product.id)}`}
              className={clsx(styles.thumb, styles.mobileCartGridThumb)}
            >
              <Image
                src={item.product.imageUrl}
                alt=""
                fill
                sizes={IMAGE_SIZES}
                unoptimized
                className={objectContain}
              />
            </Link>
            <div className={clsx(styles.productTextCol, styles.mobileCartGridText)}>
              <Link href={`/products/${String(item.product.id)}`} className={styles.nameLink}>
                {item.product.name}
              </Link>
              <div className={styles.unitPrice}>{formatPrice(item.product.price)}원</div>
            </div>
            <div className={styles.mobileCartQtyRow}>
              <div className={styles.mobileCartQtyGrow}>
                <QuantityStepper
                  fullWidth
                  value={item.quantity}
                  variant="cart"
                  disabled={qtyDisabled}
                  onChange={onQuantityChange}
                />
              </div>
              <div className={styles.mobileCartInstantWrap}>
                <button
                  type="button"
                  className={clsx(styles.instantBtn, styles.instantBtnCartRowHalf)}
                  disabled={purchaseDisabled}
                  onClick={onInstantRequest}
                >
                  {instantLabel}
                </button>
              </div>
            </div>
          </div>
          <div className={styles.mobileCartBreakdown}>
            <div className={styles.mobileCartBreakdownTotal}>
              <span>주문금액</span>
              <span className={styles.mobileCartBreakdownTotalVal}>{`${formatPrice(lineTotal)}원`}</span>
            </div>
            <div className={styles.mobileCartBreakdownRow}>
              <span>{`상품금액(총 ${String(item.quantity)}개)`}</span>
              <span>{`${formatPrice(lineTotal)}원`}</span>
            </div>
            <div className={styles.mobileCartBreakdownRow}>
              <span>배송비</span>
              <span>{`${formatPrice(deliveryFee)}원`}</span>
            </div>
            <div className={styles.mobileCartBreakdownRow}>
              <span>배송수단</span>
              <span>택배 배송</span>
            </div>
          </div>
        </div>
      </td>
    </tr>
  );
}

function CartItemDesktopTableRow({
  item,
  lineTotal,
  isLast,
  isChecked,
  onToggleChecked,
  userRole,
  deliveryFee,
  onInstantRequest,
  onDeleteLine,
  onQuantityChange,
  qtyDisabled,
  deleteDisabled,
  purchaseDisabled,
}: CartTableItemRowsProps) {
  const instantLabel = userRole === 'USER' ? '즉시 요청' : '즉시 구매';

  return (
    <tr className={clsx(styles.bodyRow, styles.cartRowDesktop, isLast && cartDesktopRowLast)}>
      <td className={styles.bodyTdCenter}>
        <span className={styles.desktopCheckboxAlignWithRemove}>
          <input
            type="checkbox"
            className={rowCheckbox}
            checked={isChecked}
            onChange={(e) => {
              onToggleChecked(e.target.checked);
            }}
            aria-label={`${item.product.name} 선택`}
          />
        </span>
      </td>
      <td className={styles.bodyTd}>
        <div className={styles.productCell}>
          <button
            type="button"
            className={styles.removeBtn}
            aria-label={`${item.product.name} 삭제`}
            onClick={onDeleteLine}
            disabled={deleteDisabled}
          >
            ×
          </button>
          <div className={styles.productInner}>
            <Link href={`/products/${String(item.product.id)}`} className={styles.thumb}>
              <Image
                src={item.product.imageUrl}
                alt=""
                fill
                sizes={IMAGE_SIZES}
                unoptimized
                className={objectContain}
              />
            </Link>
            <div className={styles.productTextCol}>
              <Link href={`/products/${String(item.product.id)}`} className={styles.nameLink}>
                {item.product.name}
              </Link>
              <div className={styles.unitPrice}>{formatPrice(item.product.price)}원</div>
            </div>
          </div>
        </div>
      </td>
      <td className={styles.bodyTdQty}>
        <div className={styles.qtyWrap}>
          <QuantityStepper
            value={item.quantity}
            variant="cart"
            disabled={qtyDisabled}
            onChange={onQuantityChange}
          />
        </div>
      </td>
      <td className={styles.bodyTdOrder}>
        <div className={styles.orderCellStack}>
          <div className={styles.lineTotal}>{formatPrice(lineTotal)}원</div>
          <button
            type="button"
            className={styles.instantBtn}
            disabled={purchaseDisabled}
            onClick={onInstantRequest}
          >
            {instantLabel}
          </button>
        </div>
      </td>
      <td className={styles.bodyTdRight}>
        <div className={styles.deliveryCellStack}>
          <div className={styles.deliveryText}>{formatPrice(deliveryFee)}원</div>
          <div className={styles.deliverySub}>택배 배송</div>
        </div>
      </td>
    </tr>
  );
}

/** 모바일·태블릿 카드 행 + 데스크톱 테이블 행 (한 상품 단위) */
export function CartTableItemRows(props: CartTableItemRowsProps) {
  return (
    <>
      <CartItemMobileCardRow {...props} />
      <CartItemDesktopTableRow {...props} />
    </>
  );
}
