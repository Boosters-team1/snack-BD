import Link from 'next/link';
import * as styles from './unauthorized.css';

export default function UnauthorizedPage() {
  return (
    <main className={styles.page}>
      <h1 className={styles.title}>접근 권한이 없습니다</h1>
      <p className={styles.body}>이 페이지는 최고 관리자만 이용할 수 있습니다.</p>
      <Link href="/products" className={styles.link}>
        상품 목록으로 돌아가기
      </Link>
    </main>
  );
}
