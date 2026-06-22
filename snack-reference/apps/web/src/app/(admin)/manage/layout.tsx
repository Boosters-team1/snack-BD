'use client';

import { usePathname, useRouter } from 'next/navigation';
import clsx from 'clsx';
import { useAuth } from '@/providers/AuthProvider';
import * as styles from './layout.css';

export default function ManageLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user } = useAuth();

  const isSuperAdmin = user?.role === 'SUPER_ADMIN';
  const isAdmin = user?.role === 'ADMIN' || isSuperAdmin;

  const usersActive = pathname === '/manage/users' || pathname.startsWith('/manage/users/');
  const budgetActive = pathname.startsWith('/manage/budgets');
  const categoriesActive = pathname.startsWith('/manage/categories');
  const faqActive = pathname.startsWith('/manage/faq');

  return (
    <div className={styles.shell}>
      <div className={styles.subNavTabs} role="tablist" aria-label="관리 하위 메뉴">
        {isSuperAdmin ? (
          <>
            <button
              type="button"
              role="tab"
              aria-selected={usersActive}
              className={clsx(styles.tabBtn, usersActive ? styles.tabBtnActive : undefined)}
              onClick={() => {
                router.push('/manage/users');
              }}
            >
              회원 관리
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={budgetActive}
              className={clsx(styles.tabBtn, budgetActive ? styles.tabBtnActive : undefined)}
              onClick={() => {
                router.push('/manage/budgets');
              }}
            >
              예산 관리
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={categoriesActive}
              className={clsx(styles.tabBtn, categoriesActive ? styles.tabBtnActive : undefined)}
              onClick={() => {
                router.push('/manage/categories');
              }}
            >
              카테고리 관리
            </button>
          </>
        ) : null}
        {isAdmin ? (
          <button
            type="button"
            role="tab"
            aria-selected={faqActive}
            className={clsx(styles.tabBtn, faqActive ? styles.tabBtnActive : undefined)}
            onClick={() => {
              router.push('/manage/faq');
            }}
          >
            FAQ 관리
          </button>
        ) : null}
      </div>

      <div className={styles.mainCol}>{children}</div>
    </div>
  );
}
