import { cookieFetch } from './fetchClient.api';
import type { CompanyMemberRole } from './companyUser.api';

export async function deleteUserById(userId: string): Promise<{ message: string }> {
  return cookieFetch<{ message: string }>(`/super-admin/users/${userId}`, { method: 'DELETE' });
}

export async function updateUserRole(
  userId: string,
  role: CompanyMemberRole,
): Promise<{ message: string; role: CompanyMemberRole }> {
  return cookieFetch<{ message: string; role: CompanyMemberRole }>(`/super-admin/users/${userId}/role`, {
    method: 'PATCH',
    body: JSON.stringify({ role }),
  });
}
