import { cookieFetch } from './fetchClient.api';

export interface AdminCategory {
  id: number;
  companyId: number;
  name: string;
  parentId: number | null;
  childCount: number;
  productCount: number;
}

export async function fetchAdminCategories(): Promise<{ categories: AdminCategory[] }> {
  return cookieFetch<{ categories: AdminCategory[] }>('/super-admin/categories');
}

export async function createAdminCategory(body: {
  name: string;
  parentId?: number | null;
}): Promise<AdminCategory> {
  return cookieFetch<AdminCategory>('/super-admin/categories', {
    method: 'POST',
    body: JSON.stringify(body),
  });
}

export async function updateAdminCategory(id: number, body: { name: string }): Promise<AdminCategory> {
  return cookieFetch<AdminCategory>(`/super-admin/categories/${String(id)}`, {
    method: 'PATCH',
    body: JSON.stringify(body),
  });
}

export async function deleteAdminCategory(id: number): Promise<void> {
  await cookieFetch<null>(`/super-admin/categories/${String(id)}`, {
    method: 'DELETE',
  });
}
