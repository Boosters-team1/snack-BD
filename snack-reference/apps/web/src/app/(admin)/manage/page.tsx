'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/providers/AuthProvider';

export default function ManageIndexPage() {
  const router = useRouter();
  const { user } = useAuth();

  useEffect(() => {
    if (!user) return;
    if (user.role === 'SUPER_ADMIN') {
      router.replace('/manage/users');
      return;
    }
    if (user.role === 'ADMIN') {
      router.replace('/manage/faq');
    }
  }, [user, router]);

  return null;
}
