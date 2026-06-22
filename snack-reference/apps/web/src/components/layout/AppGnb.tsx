'use client';

import { usePathname } from 'next/navigation';
import { isInviteSignupPath } from '@/lib/auth/inviteSignupPath';
import GuestGnb from './GuestGnb';
import AuthenticatedGnb from './AuthenticatedGnb';

export default function AppGnb() {
  const pathname = usePathname();
  const isGuestShell = pathname === '/' || pathname.startsWith('/signup');
  const isProtectedRoute =
    pathname.startsWith('/profile') ||
    pathname.startsWith('/products') ||
    pathname.startsWith('/cart') ||
    pathname.startsWith('/my') ||
    pathname.startsWith('/manage') ||
    pathname.startsWith('/order-manage') ||
    pathname.startsWith('/order-history') ||
    pathname.startsWith('/board') ||
    pathname.startsWith('/faq');

  if (
    pathname.startsWith('/login') ||
    pathname.startsWith('/signup/super-admin') ||
    isInviteSignupPath(pathname)
  ) {
    return null;
  }
  if (isGuestShell) {
    return <GuestGnb />;
  }
  if (isProtectedRoute) {
    return <AuthenticatedGnb />;
  }
  return null;
}
