'use client';

import { usePathname } from 'next/navigation';
import type { ChildrenProps } from '@/types/children.types';
import { isInviteSignupPath } from '@/lib/auth/inviteSignupPath';
import LoginGnb from './LoginGnb';
import * as styles from './generalLayout.css';

export default function GeneralLayout({ children }: ChildrenProps) {
  const currentPath = usePathname();
  const isLoginShell =
    currentPath === '/login' || currentPath === '/signup/super-admin';
  const showLoginStripShell = isLoginShell || isInviteSignupPath(currentPath);
  const isProfilePage = currentPath === '/profile' || currentPath.startsWith('/profile/');
  const isManageSection = currentPath.startsWith('/manage');
  const isAuthPage = ['/login', '/signup', '/profile'].some((p) => currentPath.startsWith(p));
  const isLandingPage = currentPath === '/';
  const isProductsSection =
    currentPath === '/products' || currentPath.startsWith('/products/');
  const isCartSection = currentPath === '/cart' || currentPath.startsWith('/cart/');
  const isMySection = currentPath.startsWith('/my/');
  const isOrderManageSection =
    currentPath === '/order-manage' || currentPath.startsWith('/order-manage/');
  const isOrderHistorySection =
    currentPath === '/order-history' || currentPath.startsWith('/order-history/');
  const isCommunitySection =
    currentPath === '/board' ||
    currentPath.startsWith('/board/') ||
    currentPath === '/faq' ||
    currentPath.startsWith('/faq/');

  const isProductListFramePage =
    currentPath === '/products' || currentPath === '/my/favorites';

  const outerClass = isLandingPage
    ? styles.outerLanding
    : showLoginStripShell
      ? styles.outerLogin
      : isProductListFramePage
        ? styles.outerProductList
        : isManageSection
          ? styles.outerManage
          : isCommunitySection
            ? styles.outerCommunity
            : isProfilePage ||
                isProductsSection ||
                isCartSection ||
                isMySection ||
                isOrderManageSection
              ? styles.outerProducts
              : isAuthPage
                ? styles.outerAuth
                : styles.outerDefault;

  const innerClass = isLandingPage
    ? styles.innerLanding
    : showLoginStripShell
      ? styles.innerLogin
      : isProductListFramePage
        ? styles.innerProductsList
        : isManageSection
          ? styles.innerManage
          : isCommunitySection
            ? styles.innerCommunity
            : isProfilePage ||
                isProductsSection ||
                isCartSection ||
                isMySection ||
                isOrderManageSection ||
                isOrderHistorySection
              ? styles.innerProducts
              : styles.innerConstrained;

  return (
    <>
      {showLoginStripShell ? <LoginGnb /> : null}
      <div className={outerClass}>
        <div className={innerClass}>{children}</div>
      </div>
    </>
  );
}
