'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import type { SideMenuItem } from '@/types/sideMenu.types';
import { HamburgerIcon } from '@/components/icons/HamburgerIcon';
import SideMenu from '@/components/layout/SideMenu';
import { objectContain } from '@/styles/image.css';
import clsx from 'clsx';
import * as styles from './appGnb.css';

export default function GuestGnb() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const menuItems: SideMenuItem[] = [
    { id: 'login', label: '로그인', href: '/login' },
    { id: 'super-admin-signup', label: '기업 담당자 회원가입', href: '/signup/super-admin' },
  ];

  /** 랜딩(/) 모바일: GNB 로고만 가운데, 우측 메뉴 숨김 */
  const isLanding = pathname === '/';

  return (
    <header className={styles.header}>
      <div className={styles.headerBand}>
        <div
          className={
            isLanding ? `${styles.headerInner} ${styles.headerInnerLandingMobile}` : styles.headerInner
          }
        >
        <Link href="/">
          <div className={styles.logoBox}>
            {/* eslint-disable-next-line @next/next/no-img-element -- SVG on orange GNB; next/image shows a dark placeholder here */}
            <img
              src="/ic_logo_gnb.svg"
              alt="스낵 로고"
              width={126}
              height={32}
              decoding="async"
              className={styles.gnbLogo}
            />
          </div>
        </Link>
        <div
          className={
            isLanding ? `${styles.guestRight} ${styles.guestRightLandingHideOnMobile}` : styles.guestRight
          }
        >
          <HamburgerIcon className={styles.hamburger} onClick={() => { setOpen(true); }} />
          <div className={styles.desktopLinks}>
            <Link href="/login" className={styles.linkRow}>
              <div className={styles.icon24}>
                {/* eslint-disable-next-line @next/next/no-img-element -- 24×24 GNB icon; fill layout blew up to full viewport */}
                <img
                  src="/ic_lock.svg"
                  alt=""
                  width={24}
                  height={24}
                  decoding="async"
                  className={clsx(styles.lockIconImg, objectContain)}
                />
              </div>
              <p className={styles.linkText}>로그인</p>
            </Link>
            <Link href="/signup/super-admin" className={styles.linkRow}>
              <p className={styles.linkText}>기업 담당자 회원가입</p>
            </Link>
          </div>
        </div>
        </div>
      </div>
      <SideMenu
        items={menuItems}
        isOpen={open}
        currentPath={pathname}
        onClose={() => { setOpen(false); }}
        onItemClick={(item) => {
          if (item.href) {
            router.push(item.href);
            setOpen(false);
          }
        }}
      />
    </header>
  );
}
