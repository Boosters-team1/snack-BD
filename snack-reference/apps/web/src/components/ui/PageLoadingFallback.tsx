import * as styles from './pageLoading.css';

interface Props {
  as?: 'p' | 'main';
}

export function PageLoadingFallback({ as: Tag = 'p' }: Props) {
  return <Tag className={styles.fallback}>로딩 중...</Tag>;
}
