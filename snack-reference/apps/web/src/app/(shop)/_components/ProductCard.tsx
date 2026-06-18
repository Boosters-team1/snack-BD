'use client';

import Image from 'next/image';
import Link from 'next/link';
import ProductFavoriteButton from '@/app/(shop)/_components/ProductFavoriteButton';
import { formatPrice } from '@/lib/utils/formatPrice';
import type { ProductListItem } from '@/types/product.types';
import { belowDesktopImageSizes } from '@/styles/breakpoints';
import { objectContain } from '@/styles/image.css';
import * as mediaStyles from './ProductCard.css';
import * as gridStyles from './ProductCardList.css';

interface ProductCardProps {
  product: ProductListItem;
  href: string;
}

export default function ProductCard({ product, href }: ProductCardProps) {
  return (
    <Link href={href} className={gridStyles.card}>
      <div className={mediaStyles.imageWrap}>
        <div className={mediaStyles.imageInner}>
          <Image
            src={product.imageUrl}
            alt=""
            fill
            sizes={belowDesktopImageSizes('158px', '402px')}
            unoptimized
            className={objectContain}
          />
        </div>
      </div>
      <div className={mediaStyles.categoryRow}>
        <span className={mediaStyles.categoryName}>{product.category.name}</span>
        <div className={mediaStyles.categoryAside}>
          <span className={mediaStyles.purchaseInCategoryAside}>
            {formatPrice(product.cumulativeSales)}회 구매
          </span>
        </div>
      </div>
      <div className={mediaStyles.nameRow}>
        <span className={mediaStyles.productName}>{product.name}</span>
        <ProductFavoriteButton productId={product.id} isFavorite={product.isFavorite} />
      </div>
      <div className={mediaStyles.price}>{formatPrice(product.price)}원</div>
    </Link>
  );
}
