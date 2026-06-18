'use client';

import { usePathname, useRouter } from 'next/navigation';
import clsx from 'clsx';
import * as manageStyles from '@/app/(admin)/manage/layout.css';

export default function OrderManageLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const manageActive =
    pathname === '/order-manage' ||
    (pathname.startsWith('/order-manage/') && !pathname.startsWith('/order-manage/payment'));
  const paymentActive = pathname.startsWith('/order-manage/payment');

  return (
    <div className={manageStyles.shell}>
      <div className={manageStyles.subNavTabs} role="tablist" aria-label="구매 요청 하위 메뉴">
        <button
          type="button"
          role="tab"
          aria-selected={manageActive && !paymentActive}
          className={clsx(
            manageStyles.tabBtn,
            manageActive && !paymentActive ? manageStyles.tabBtnActive : undefined,
          )}
          onClick={() => {
            router.push('/order-manage');
          }}
        >
          구매요청 관리
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={paymentActive}
          className={clsx(
            manageStyles.tabBtn,
            paymentActive ? manageStyles.tabBtnActive : undefined,
          )}
          onClick={() => {
            router.push('/order-manage/payment');
          }}
        >
          구매요청 결재
        </button>
      </div>
      <div className={manageStyles.mainCol}>{children}</div>
    </div>
  );
}
