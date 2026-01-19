import routes from '@/routes';
import { checkAuthWithCookie } from '@/utils/autth';
import { authTokenExpiration } from '@/utils/const ';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// List of public paths that don't require authentication
const publicPaths = [
  routes.login,
  routes.register,
  routes.forgotPassword,
  routes.resetPassword,
];

const authMiddleware = async (request: NextRequest) => {
  const { pathname } = request.nextUrl;

  const isPublicPath = publicPaths.some((path) => pathname.startsWith(path));
  const isAuthenticated = await checkAuthWithCookie(authTokenExpiration, async () => {
    return false
  })


  // If it's a public path and user is already authenticated, redirect to home
  if (isPublicPath && isAuthenticated) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  // If it's a protected path and user is not authenticated, redirect to login
  if (!isPublicPath && !isAuthenticated) {
    const loginUrl = new URL(routes.login, request.url);
    // Store the current path to redirect back after login
    if (pathname !== '/') {
      loginUrl.searchParams.set('callbackUrl', pathname);
    }
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
};

export default authMiddleware;

// Optional: specify paths where middleware applies
export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
