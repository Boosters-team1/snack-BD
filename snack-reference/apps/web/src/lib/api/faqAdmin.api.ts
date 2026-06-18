import { cookieFetch } from './fetchClient.api';

export interface AdminFaqItem {
  id: number;
  sortOrder: number;
  question: string;
  answer: string;
  isPublished: boolean;
}

export interface CreateAdminFaqBody {
  question: string;
  answer: string;
  sortOrder?: number;
}

export interface UpdateAdminFaqBody {
  question: string;
  answer: string;
}

export async function fetchAdminFaqItems(): Promise<AdminFaqItem[]> {
  return cookieFetch<AdminFaqItem[]>('/admin/faq');
}

export async function createAdminFaqItem(body: CreateAdminFaqBody): Promise<AdminFaqItem> {
  return cookieFetch<AdminFaqItem>('/admin/faq', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

export async function updateAdminFaqItem(
  id: number,
  body: UpdateAdminFaqBody,
): Promise<AdminFaqItem> {
  return cookieFetch<AdminFaqItem>(`/admin/faq/${String(id)}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

export async function deleteAdminFaqItem(id: number): Promise<void> {
  await cookieFetch<null>(`/admin/faq/${String(id)}`, {
    method: 'DELETE',
  });
}
