'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/providers/AuthProvider';
import type { SideMenuItem } from '@/types/sideMenu.types';
import { HamburgerIcon } from '@/components/icons/HamburgerIcon';
import SideMenu from '@/components/layout/SideMenu';
import ProfileAvatar from '@/components/layout/ProfileAvatar';
import { getCartItems } from '@/lib/api/cart.api';
import { cartItemsQueryKey } from '@/lib/queryKeys/cart';
import * as styles from './appGnb.css';

export default function AuthenticatedGnb() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();

  const { data: cartData } = useQuery({
    queryKey: cartItemsQueryKey,
    queryFn: getCartItems,
    staleTime: 30 * 1000,
  });
  const cartLineCount = (cartData?.cart ?? []).length;

  const navItems: SideMenuItem[] = useMemo(() => {
    const items: SideMenuItem[] = [
      { id: 'products', label: '상품 리스트', href: '/products' },
      { id: 'favorites', label: '찜목록', href: '/my/favorites' },
      { id: 'purchase-history', label: '구매 요청 내역', href: '/my/order-list' },
    ];
    if (user?.role === 'ADMIN' || user?.role === 'SUPER_ADMIN') {
      items.push(
        { id: 'order-manage', label: '구매 요청 관리', href: '/order-manage' },
        { id: 'order-history', label: '구매 내역 확인', href: '/order-history' },
      );
    }
    items.push({ id: 'product-register', label: '상품 등록 내역', href: '/products/registrations' }, { id: 'board', label: '자유게시판', href: '/board' }, { id: 'faq', label: 'FAQ', href: '/faq' });
    if (user?.role === 'ADMIN' || user?.role === 'SUPER_ADMIN') {
      items.push({
        id: 'manage',
        label: '관리',
        href: user.role === 'SUPER_ADMIN' ? '/manage/users' : '/manage/faq',
      });
    }
    return items;
  }, [user]);

  const sideItems: SideMenuItem[] = useMemo(() => {
    const base: SideMenuItem[] = [
      { id: 'cart', label: 'Cart', href: '/cart' },
      ...navItems,
    ];
    base.push(
      { id: 'profile', label: 'Profile', href: '/profile' },
      { id: 'logout', label: 'Logout', href: '' },
    );
    return base;
  }, [navItems]);

  const navActive = (href: string) => {
    if (href === '/products/registrations') {
      return pathname === '/products/registrations';
    }
    if (href === '/products') {
      return (
        pathname === '/products' ||
        (pathname.startsWith('/products/') && !pathname.startsWith('/products/registrations'))
      );
    }
    if (href === '/my/favorites') {
      return pathname === '/my/favorites';
    }
    if (href === '/my/order-list') {
      return pathname === '/my/order-list' || pathname.startsWith('/my/order-list/');
    }
    if (href === '/order-manage') {
      return pathname === '/order-manage' || pathname.startsWith('/order-manage/');
    }
    if (href === '/order-history') {
      return pathname === '/order-history' || pathname.startsWith('/order-history/');
    }
    if (href === '/cart') {
      return pathname === '/cart' || pathname.startsWith('/cart/');
    }
    if (href === '/manage/users') {
      return pathname.startsWith('/manage');
    }
    if (href === '/board') {
      return pathname === '/board' || pathname.startsWith('/board/');
    }
    if (href === '/faq') {
      return pathname === '/faq' || pathname.startsWith('/faq/');
    }
    return pathname === href;
  };

  return (
    <header className={styles.header}>
      <div className={styles.headerBand}>
        <div className={styles.headerInner}>
        <div className={styles.leftCluster}>
          <Link href="/products" aria-label="상품 목록으로">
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
          <nav className={styles.navDesktop} aria-label="주요 메뉴">
            {navItems.map((item) =>
              item.href ? (
                <Link key={item.id} href={item.href} className={styles.navLink}>
                  <span className={navActive(item.href) ? styles.navLinkActive : undefined}>{item.label}</span>
                </Link>
              ) : null,
            )}
          </nav>
        </div>

        <div className={styles.authRight}>
          <Link
            href="/cart"
            className={styles.cartNavLink}
            aria-label={cartLineCount > 0 ? `Cart, ${String(cartLineCount)} items` : 'Cart'}
          >
            <span className={styles.cartNavLabel}>Cart</span>
            {cartLineCount > 0 ? <span className={styles.cartBadge}>{String(cartLineCount)}</span> : null}
          </Link>
          <div className={styles.bar} aria-hidden />
          <Link
            href="/profile"
            className={styles.profileCluster}
            aria-label="프로필"
          >
            <ProfileAvatar label={user ? user.name.charAt(0) : ''} />
            <span className={styles.profileLabel}>Profile</span>
          </Link>
          <div className={styles.bar} aria-hidden />
          <button type="button" className={styles.logoutBtn} onClick={() => void logout()}>
            Logout
          </button>
          <HamburgerIcon className={styles.hamburgerMd} onClick={() => { setOpen((v) => !v); }} />
        </div>
        </div>
      </div>

      <SideMenu
        items={sideItems}
        isOpen={open}
        currentPath={pathname}
        onClose={() => { setOpen(false); }}
        onItemClick={(item) => {
          if (item.id === 'logout') {
            void logout();
            setOpen(false);
          } else if (item.href) {
            router.push(item.href);
            setOpen(false);
          }
        }}
      />
    </header>
  );
}
