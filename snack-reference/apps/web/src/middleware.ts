import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { requiresAuth } from '@/lib/auth/authPaths';
import { verifyAccessToken } from '@/lib/auth/verifyAccessToken';

function isPublicStaticAsset(pathname: string): boolean {
  return /\.(?:svg|png|jpe?g|gif|webp|ico)$/i.test(pathname);
}

/** Never run auth redirects on framework or API assets. */
function isFrameworkOrApiPath(pathname: string): boolean {
  return (
    pathname.startsWith('/_next/static') ||
    pathname.startsWith('/_next/image') ||
    pathname.startsWith('/api') ||
    pathname === '/favicon.ico'
  );
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const authToken = request.cookies.get('accessToken')?.value;

  if (isFrameworkOrApiPath(pathname) || isPublicStaticAsset(pathname)) {
    return NextResponse.next();
  }

  if (pathname === '/' && authToken) {
    const verified = await verifyAccessToken(authToken);
    if (verified) {
      return NextResponse.redirect(new URL('/products', request.url));
    }
  }

  if (!requiresAuth(pathname)) {
    return NextResponse.next();
  }

  if (!authToken) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  const verified = await verifyAccessToken(authToken);
  // Cookie present but JWT verify failed (expired token, or JWT_SECRET unavailable in Edge at build).
  // Allow navigation — API routes still enforce auth; client refresh handles expiry.
  if (!verified) {
    return NextResponse.next();
  }

  const { role: userRole } = verified;

  const superAdminOnlyPaths = ['/manage/users', '/manage/budgets', '/manage/categories'];
  const isSuperAdminOnly = superAdminOnlyPaths.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );

  if (isSuperAdminOnly && (userRole === 'USER' || userRole === 'ADMIN')) {
    return NextResponse.redirect(new URL('/unauthorized', request.url));
  }

  const isOrderManagePath =
    pathname === '/order-manage' || pathname.startsWith('/order-manage/');
  const isOrderHistoryPath =
    pathname === '/order-history' || pathname.startsWith('/order-history/');

  if ((isOrderManagePath || isOrderHistoryPath) && userRole === 'USER') {
    return NextResponse.redirect(new URL('/unauthorized', request.url));
  }

  const isManagePath = pathname === '/manage' || pathname.startsWith('/manage/');
  if (isManagePath && userRole === 'USER') {
    return NextResponse.redirect(new URL('/unauthorized', request.url));
  }

  return NextResponse.next();
}

export const config = {
  // Plain string required — Next.js build cannot analyze String.raw in config.matcher.
  // eslint-disable-next-line unicorn/prefer-string-raw -- Next 16 matcher must be a static string literal
  matcher: ['/((?!api|_next/static|_next/image|favicon\\.ico).*)'],
};
