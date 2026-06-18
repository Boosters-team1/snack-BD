'use client';

import Image from 'next/image';
import Link from 'next/link';
import * as styles from './appGnb.css';

/** 로그인: 실제 GNB와 동일 위치·구조(회색 셸 + 1920 오렌지 밴드 + 가운데 로고), 링크 없음 */
export default function LoginGnb() {
  return (
    <header className={styles.header}>
      <div className={styles.headerBand}>
        <div className={styles.headerInnerLoginOnly}>
          <Link href="/" aria-label="홈으로">
            <div className={styles.logoBox}>
              <Image
                src="/ic_logo_gnb.svg"
                alt="스낵 로고"
                width={375}
                height={54}
                priority
                unoptimized
                className={styles.gnbLogo}
              />
            </div>
          </Link>
        </div>
      </div>
    </header>
  );
}
