import type { CategoryTree } from '@/types/product.types';

export function parseCategoryIdFromSearchParams(searchParams: {
  get: (key: string) => string | null;
}): number | undefined {
  const raw = searchParams.get('category');
  if (!raw) return undefined;
  const n = Number(raw);
  if (!Number.isFinite(n) || !Number.isInteger(n)) return undefined;
  return n;
}

export function resolveCategorySelection(tree: CategoryTree | undefined, categoryId: number | undefined) {
  const empty = {
    parent: null as { id: number; name: string } | null,
    activeParentId: null as number | null,
    activeChildId: null as number | null,
    children: [] as { id: number; name: string }[],
  };
  if (!tree || categoryId === undefined) {
    return empty;
  }
  const parentHit = tree.parentCategory.find((p) => p.id === categoryId);
  if (parentHit) {
    const children = tree.childrenCategory[parentHit.name] ?? [];
    return { parent: parentHit, activeParentId: parentHit.id, activeChildId: null, children };
  }
  for (const p of tree.parentCategory) {
    const kids = tree.childrenCategory[p.name] ?? [];
    const ch = kids.find((c) => c.id === categoryId);
    if (ch) {
      return { parent: p, activeParentId: p.id, activeChildId: ch.id, children: kids };
    }
  }
  return empty;
}
