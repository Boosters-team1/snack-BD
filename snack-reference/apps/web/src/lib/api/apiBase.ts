/** Relative public API base (Render onrender: `/api` → Next rewrites to snack-api). */
function isProxiedPublicApiUrl(url: string | undefined): boolean {
  return !!url && url.startsWith('/');
}

/**
 * Browser: `NEXT_PUBLIC_API_URL` (e.g. `/api` on Render, `http://localhost:4000` locally).
 * Server (RSC/middleware does not use this): direct `API_URL` when public base is proxied.
 */
export function getApiBaseUrl(): string {
  const publicUrl = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';

  if (typeof document === 'undefined' && isProxiedPublicApiUrl(publicUrl)) {
    return process.env.API_URL ?? 'http://localhost:4000';
  }

  return publicUrl;
}
