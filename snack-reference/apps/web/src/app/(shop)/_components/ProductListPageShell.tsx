'use client';

import type { ReactNode } from 'react';
import * as layoutStyles from './ProductListPageShell.css';

interface ProductListPageShellProps {
  header?: ReactNode;
  children: ReactNode;
}

export default function ProductListPageShell({ header, children }: ProductListPageShellProps) {
  return (
    <div
      className={`${layoutStyles.page} ${layoutStyles.productsPageFullBleed} ${layoutStyles.productsPageDesktopFrame}`}
    >
      {header}
      <div className={layoutStyles.productsListFixedOuter}>
        <div className={layoutStyles.productsListFixedCanvas}>
          <div className={layoutStyles.productsListFixedScroll}>{children}</div>
        </div>
      </div>
    </div>
  );
}
