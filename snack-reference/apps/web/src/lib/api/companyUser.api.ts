import { cookieFetch } from './fetchClient.api';

export type CompanyMemberRole = 'ADMIN' | 'USER';

export interface CompanyMember {
  id: string;
  email: string;
  name: string;
  role: CompanyMemberRole;
}

interface CompanyMemberListResponse {
  message: string;
  users: CompanyMember[];
}

export async function fetchAllCompanyUsers(params?: { name?: string; limit?: number }): Promise<CompanyMember[]> {
  const q = new URLSearchParams();
  if (params?.name) q.set('name', params.name);
  if (params?.limit) q.set('limit', String(params.limit));
  const qs = q.toString();
  const res = await cookieFetch<CompanyMemberListResponse>(`/super-admin/users${qs ? `?${qs}` : ''}`);
  return res.users;
}
