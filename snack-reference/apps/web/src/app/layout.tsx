import type { Metadata } from 'next';
import { Providers } from './providers';
import '@/styles/vars.css';
import './globals.css';
import AppGnb from '@/components/layout/AppGnb';
import GeneralLayout from '@/components/layout/GeneralLayout';
import * as styles from './layout.css';

export const metadata: Metadata = {
  title: '스낵(Snack)',
  description: '간식 구매·관리 서비스',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <Providers>
          <AppGnb />
          <main className={styles.main}>
            <GeneralLayout>{children}</GeneralLayout>
          </main>
        </Providers>
      </body>
    </html>
  );
}
