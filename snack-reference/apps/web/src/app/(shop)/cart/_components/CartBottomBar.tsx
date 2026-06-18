import * as styles from '../cartPage.css';

interface Props {
  cartCount: number;
  checkedCount: number;
  isDeletePending: boolean;
  onDeleteAll: () => void;
  onDeleteSelected: () => void;
}

export default function CartBottomBar({
  cartCount,
  checkedCount,
  isDeletePending,
  onDeleteAll,
  onDeleteSelected,
}: Props) {
  return (
    <div className={styles.bottomBar}>
      <button
        type="button"
        className={styles.bottomGhostBtn}
        disabled={cartCount === 0 || isDeletePending}
        onClick={onDeleteAll}
      >
        전체 상품 삭제
      </button>
      <button
        type="button"
        className={styles.bottomGhostBtn}
        disabled={checkedCount === 0 || isDeletePending}
        onClick={onDeleteSelected}
      >
        선택 상품 삭제
      </button>
    </div>
  );
}
