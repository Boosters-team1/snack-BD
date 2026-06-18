import type { AuthUser } from '@/types/auth.types';
import { cookieFetch } from './fetchClient.api';

export const getUserApi = async (): Promise<AuthUser> => {
  const res = await cookieFetch<{ user: AuthUser }>('/users/me');
  return res.user;
};
