'use client';

import { Heart } from 'lucide-react';
import { useToggleFavorite } from '@/hooks/useToggleFavorite';
import * as styles from './productFavoriteButton.css';

const FAVORITE_FILL = '#E9655E';

interface ProductFavoriteButtonProps {
  productId: number;
  isFavorite: boolean;
  className?: string;
}

export default function ProductFavoriteButton({
  productId,
  isFavorite,
  className,
}: ProductFavoriteButtonProps) {
  const { mutate, isPending } = useToggleFavorite(productId);

  return (
    <button
      type="button"
      className={className ?? styles.button}
      disabled={isPending}
      aria-label={isFavorite ? '찜 해제' : '찜하기'}
      aria-pressed={isFavorite}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        mutate(isFavorite);
      }}
    >
      <Heart
        className={styles.icon}
        aria-hidden
        fill={isFavorite ? FAVORITE_FILL : 'none'}
        stroke={isFavorite ? FAVORITE_FILL : 'currentColor'}
      />
    </button>
  );
}
