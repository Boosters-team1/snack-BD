import { getApiBaseUrl } from '@/lib/api/apiBase';
import { rateLimitUserMessage } from '@/lib/api/rateLimitMessage';

export type SessionExpiredHandler = () => void;

let sessionExpiredHandler: SessionExpiredHandler | null = null;
let sessionExpiredNotifyInFlight = false;

/** Register handler from AuthProvider (client). Pass null on unmount. */
export function setSessionExpiredHandler(handler: SessionExpiredHandler | null): void {
  sessionExpiredHandler = handler;
}

function fallbackRedirectToLogin(): void {
  try {
    globalThis.location.href = '/login';
  } catch {
    /* non-browser */
  }
}

function notifySessionExpired(): void {
  if (sessionExpiredNotifyInFlight) return;
  sessionExpiredNotifyInFlight = true;
  try {
    if (sessionExpiredHandler) {
      sessionExpiredHandler();
    } else {
      fallbackRedirectToLogin();
    }
  } finally {
    queueMicrotask(() => {
      sessionExpiredNotifyInFlight = false;
    });
  }
}

async function parseErrorMessage(response: Response): Promise<string> {
  const text = await response.text();
  if (!text) {
    return `HTTP error! status: ${String(response.status)}`;
  }
  try {
    const data = JSON.parse(text) as { message?: string };
    if (data.message) return data.message;
  } catch {
    /* not JSON — e.g. proxy "no healthy upstream" */
  }
  if (text.length < 200) return text;
  return `HTTP error! status: ${String(response.status)}`;
}

async function postRefresh(): Promise<void> {
  const baseUrl = getApiBaseUrl();
  const response = await fetch(`${baseUrl}/auth/refresh-token`, {
    method: 'POST',
    credentials: 'include',
    cache: 'no-store',
  });
  if (!response.ok) {
    throw new Error('refresh failed');
  }
}

export const cookieFetch = async <T>(path: string, options: RequestInit = {}): Promise<T> => {
  const baseUrl = getApiBaseUrl();
  const { headers: optHeaders, ...rest } = options;
  const isFormData = rest.body instanceof FormData;

  const headers = new Headers({
    ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
  });
  if (optHeaders instanceof Headers) {
    for (const [key, value] of optHeaders.entries()) {
      headers.set(key, value);
    }
  } else if (optHeaders && typeof optHeaders === 'object') {
    for (const [key, value] of Object.entries(optHeaders as Record<string, string>)) {
      if (typeof value === 'string') {
        headers.set(key, value);
      }
    }
  }

  const request = async () =>
    fetch(`${baseUrl}${path}`, {
      credentials: 'include',
      cache: 'no-store',
      ...rest,
      headers,
    });

  let response = await request();
  const isRefreshRequest = path === '/auth/refresh-token';

  if (response.status === 401 && !isRefreshRequest) {
    try {
      await postRefresh();
      response = await request();
    } catch {
      notifySessionExpired();
      throw new Error('세션이 만료되었습니다. 다시 로그인해주세요.');
    }
  }

  if (!response.ok) {
    if (response.status === 429) {
      throw new Error(rateLimitUserMessage(response.headers.get('Retry-After')));
    }
    throw new Error(await parseErrorMessage(response));
  }

  if (response.status === 204) {
    return null as T;
  }

  const text = await response.text();
  if (!text) return null as T;
  try {
    return JSON.parse(text) as T;
  } catch {
    throw new Error(
      `API 응답 형식이 올바르지 않습니다. API(${baseUrl})과 API 서버 실행 여부를 확인하세요.`,
    );
  }
};
