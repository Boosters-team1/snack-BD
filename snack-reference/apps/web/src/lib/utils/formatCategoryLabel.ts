import { resolveCategorySelection } from '@/app/(shop)/products/_components/categorySelection';
import type { CategoryTree } from '@/types/product.types';

export interface ProductCategoryRef {
  id: number;
  name: string;
  parentId: number | null;
}

/** 카테고리 트리 + id → UI 표시용 라벨 (예: `음료 · 탄산음료`) */
export function formatCategoryLabel(
  tree: CategoryTree | undefined,
  categoryId: number,
): string {
  if (!tree) return '';
  const sel = resolveCategorySelection(tree, categoryId);
  if (!sel.parent) return '';
  if (sel.activeChildId) {
    const child = (tree.childrenCategory[sel.parent.name] ?? []).find(
      (c) => c.id === sel.activeChildId,
    );
    if (child) return `${sel.parent.name} · ${child.name}`;
  }
  return sel.parent.name;
}

/**
 * 상품 API category 기준 — 트리 로딩 전·매칭 실패 시 `category.name` 유지
 * (기존 `categoryMetaLine`과 동일 UX)
 */
export function formatCategoryLabelFromProduct(
  tree: CategoryTree | undefined,
  category: ProductCategoryRef,
): string {
  if (!tree) return category.name;
  const label = formatCategoryLabel(tree, category.id);
  return label || category.name;
}
