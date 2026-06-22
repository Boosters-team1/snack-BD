'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import clsx from 'clsx';
import type { CategoryTree } from '@/types/product.types';
import { resolveCategorySelection } from './categorySelection';
import * as navStyles from './styles/productCategoryNav.css';

interface ProductCategoryNavProps {
  tree: CategoryTree;
  /** Highlighted category (URL param or product category id). */
  selectedCategoryId: number | undefined;
}

export default function ProductCategoryNav({ tree, selectedCategoryId }: ProductCategoryNavProps) {
  const selection = useMemo(
    () => resolveCategorySelection(tree, selectedCategoryId),
    [tree, selectedCategoryId],
  );

  return (
    <div className={navStyles.categoryBlock}>
      <div className={navStyles.categoryRowTop} role="navigation" aria-label="대분류">
        <Link
          href="/products"
          className={clsx(
            navStyles.categoryTab,
            selectedCategoryId === undefined ? navStyles.categoryTabActive : undefined,
          )}
        >
          전체
        </Link>
        {tree.parentCategory.map((p) => (
          <Link
            key={p.id}
            href={`/products?category=${String(p.id)}`}
            className={clsx(
              navStyles.categoryTab,
              selection.activeParentId === p.id ? navStyles.categoryTabActive : undefined,
            )}
          >
            {p.name}
          </Link>
        ))}
      </div>
      <div
        className={clsx(
          navStyles.categoryRowSub,
          selection.parent && selection.children.length > 0
            ? navStyles.categoryRowSubDivider
            : undefined,
        )}
        data-empty={selection.parent && selection.children.length > 0 ? undefined : ''}
        role="navigation"
        aria-label="소분류"
        aria-hidden={!(selection.parent && selection.children.length > 0)}
      >
        {selection.parent && selection.children.length > 0
          ? selection.children.map((c) => (
              <Link
                key={c.id}
                href={`/products?category=${String(c.id)}`}
                className={clsx(
                  navStyles.categoryTab,
                  selection.activeChildId === c.id ? navStyles.categoryTabActive : undefined,
                )}
              >
                {c.name}
              </Link>
            ))
          : null}
      </div>
    </div>
  );
}
