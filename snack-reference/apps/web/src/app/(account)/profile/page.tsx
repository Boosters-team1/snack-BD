'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/providers/AuthProvider';
import ProfileForm from './_components/ProfileForm';
import * as styles from './_components/profile.css';

export default function ProfilePage() {
  const { user, isSessionLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isSessionLoading || user) return;
    const id = globalThis.setTimeout(() => {
      router.replace('/login');
    }, 1200);
    return () => { globalThis.clearTimeout(id); };
  }, [user, isSessionLoading, router]);

  if (!user) {
    return (
      <div className={styles.pageWrap}>
        <p className={styles.loadingText}>불러오는 중…</p>
      </div>
    );
  }

  return (
    <div className={styles.pageWrap}>
      <ProfileForm />
    </div>
  );
}
