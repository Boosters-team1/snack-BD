import type { Response } from 'express';

type SameSiteOption = 'lax' | 'strict' | 'none';

function resolveCookieDomain(): string | undefined {
  const isProduction = process.env.NODE_ENV === 'production';
  const cookieDomain = process.env.COOKIE_DOMAIN?.trim();
  if (!isProduction) return undefined;

  if (cookieDomain === 'local' || cookieDomain === 'off' || !cookieDomain) {
    return undefined;
  }
  return cookieDomain;
}

/**
 * Render onrender(Web/API 다른 호스트)는 cross-site fetch 로그인이라
 * SameSite=Lax 쿠키는 브라우저가 저장하지 않음 → None+Secure 필요.
 * 같은 루트의 커스텀 도메인(Web+API)은 COOKIE_DOMAIN=.example.com 등으로 Lax 유지.
 */
function resolveSameSite(): SameSiteOption {
  const explicit = process.env.COOKIE_SAMESITE?.trim().toLowerCase();
  if (explicit === 'none' || explicit === 'lax' || explicit === 'strict') {
    return explicit;
  }

  const domain = process.env.COOKIE_DOMAIN?.trim();
  if (process.env.NODE_ENV === 'production' && (domain === 'off' || domain === 'local')) {
    return 'none';
  }

  return 'lax';
}

function cookieBase(): {
  httpOnly: boolean;
  secure: boolean;
  sameSite: SameSiteOption;
  path: string;
  domain?: string;
} {
  const isProduction = process.env.NODE_ENV === 'production';
  const sameSite = resolveSameSite();
  const secure =
    sameSite === 'none'
      ? true
      : process.env.COOKIE_SECURE === 'false'
        ? false
        : process.env.COOKIE_SECURE === 'true'
          ? true
          : isProduction;

  const domain = resolveCookieDomain();

  return {
    httpOnly: true,
    secure,
    sameSite,
    path: '/',
    ...(domain ? { domain } : {}),
  };
}

export function setAuthCookies(res: Response, accessToken: string, refreshToken: string): void {
  const base = cookieBase();
  const accessExpires = new Date(Date.now() + 60 * 60 * 1000);
  const refreshExpires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
  res.cookie('accessToken', accessToken, { ...base, expires: accessExpires });
  res.cookie('refreshToken', refreshToken, { ...base, expires: refreshExpires });
}

export function setRefreshedAuthCookies(res: Response, accessToken: string, refreshToken: string): void {
  const base = cookieBase();
  const accessExpires = new Date(Date.now() + 15 * 60 * 1000);
  const refreshExpires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
  res.cookie('accessToken', accessToken, { ...base, expires: accessExpires });
  res.cookie('refreshToken', refreshToken, { ...base, expires: refreshExpires });
}

export function clearAuthCookies(res: Response): void {
  const base = cookieBase();
  res.clearCookie('accessToken', base);
  res.clearCookie('refreshToken', base);
}
