/** Paths that do not require a session cookie in middleware. */
export function isPublicAuthPath(pathname: string): boolean {
  if (pathname === '/' || pathname === '/unauthorized' || pathname === '/fail') {
    return true;
  }
  if (pathname === '/checkout' || pathname.startsWith('/checkout/')) {
    return false;
  }
  if (pathname === '/success' || pathname.startsWith('/success/')) {
    return false;
  }
  if (pathname === '/login' || pathname.startsWith('/signup') || pathname.startsWith('/auth')) {
    return true;
  }
  if (pathname === '/board' || pathname.startsWith('/board/')) {
    return false;
  }
  if (pathname === '/faq' || pathname.startsWith('/faq/')) {
    return false;
  }
  return false;
}

/** Paths that require a valid accessToken (verified in middleware). */
export function requiresAuth(pathname: string): boolean {
  return !isPublicAuthPath(pathname);
}

/**
 * Client: call GET /users/me to hydrate user (header, favorites, etc.).
 * Broader than `requiresAuth` for landing/auth pages only — shop routes use both middleware + session fetch.
 */
export function shouldFetchAuthSession(pathname: string): boolean {
  if (pathname === '/login' || pathname.startsWith('/signup') || pathname.startsWith('/auth')) {
    return false;
  }
  if (pathname === '/' || pathname === '/unauthorized' || pathname === '/fail') {
    return false;
  }
  return true;
}
