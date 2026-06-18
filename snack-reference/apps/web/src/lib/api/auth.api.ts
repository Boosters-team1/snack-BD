import type { AuthUser } from '@/types/auth.types';
import { getApiBaseUrl } from '@/lib/api/apiBase';
import { rateLimitUserMessage } from '@/lib/api/rateLimitMessage';

async function throwAuthApiError(response: Response, fallback: string): Promise<never> {
  if (response.status === 429) {
    throw new Error(rateLimitUserMessage(response.headers.get('Retry-After')));
  }
  const errorData = (await response.json().catch(() => ({}))) as {
    message?: string | string[];
  };
  const msg = errorData.message;
  const text = Array.isArray(msg) ? msg.join(' ') : (msg ?? fallback);
  throw new Error(text);
}

function isUserPayload(value: unknown): value is { user: AuthUser } {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  if (!('user' in value)) {
    return false;
  }
  const u = (value as { user: unknown }).user;
  return typeof u === 'object' && u !== null;
}

export const loginApi = async (email: string, password: string) => {
  const response = await fetch(`${getApiBaseUrl()}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
    credentials: 'include',
  });
  if (!response.ok) {
    await throwAuthApiError(response, '로그인에 실패했습니다');
  }
  const result: unknown = await response.json();
  if (isUserPayload(result)) {
    return result.user;
  }
  return result as AuthUser;
};

export const logoutApi = async () => {
  const response = await fetch(`${getApiBaseUrl()}/auth/logout`, {
    method: 'POST',
    credentials: 'include',
    cache: 'no-store',
  });
  if (!response.ok && response.status !== 401) {
    console.warn(`logout API responded ${String(response.status)}`);
  }
};

export interface SignUpSuperAdminPayload {
  email: string;
  name: string;
  companyName: string;
  bizNumber: string;
  password: string;
  passwordConfirm: string;
}

export interface InviteInfoResponse {
  id: string;
  name: string;
  email: string;
  expiresAt: string;
  isUsed: boolean;
  role: 'ADMIN' | 'USER';
}

export async function getInviteInfoApi(inviteId: string): Promise<InviteInfoResponse> {
  const response = await fetch(`${getApiBaseUrl()}/invite/${encodeURIComponent(inviteId)}`, {
    method: 'GET',
    cache: 'no-store',
  });
  if (!response.ok) {
    const errorData = (await response.json().catch(() => ({}))) as { message?: string | string[] };
    const msg = errorData.message;
    const text = Array.isArray(msg) ? msg.join(' ') : (msg ?? '초대 정보를 불러오지 못했습니다');
    throw new Error(text);
  }
  return response.json() as Promise<InviteInfoResponse>;
}

export interface SignUpInvitePayload {
  inviteId: string;
  password: string;
  passwordConfirm: string;
}

export async function signUpInviteApi(data: SignUpInvitePayload): Promise<{ message: string; user: AuthUser }> {
  const response = await fetch(`${getApiBaseUrl()}/auth/signup-invite`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      inviteId: data.inviteId,
      password: data.password,
      confirmPassword: data.passwordConfirm,
    }),
    credentials: 'include',
  });
  if (!response.ok) {
    await throwAuthApiError(response, '회원가입에 실패했습니다');
  }
  return response.json() as Promise<{ message: string; user: AuthUser }>;
}

export const signUpSuperAdminApi = async (data: SignUpSuperAdminPayload): Promise<unknown> => {
  const { passwordConfirm, ...rest } = data;
  const response = await fetch(`${getApiBaseUrl()}/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...rest, confirmPassword: passwordConfirm }),
    credentials: 'include',
  });
  if (!response.ok) {
    await throwAuthApiError(response, '회원가입에 실패했습니다');
  }
  return response.json();
};
