import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

// TEMPORARY maintenance mode (issue #1): while the database is unavailable every public
// page is rewritten to the static /maintenance page. Set to false (or revert this commit)
// before/when PR #2 merges.
const MAINTENANCE = true;

const authProxy = withAuth(
  function proxy(req) {
    // Return NextResponse.next() to continue
    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
    pages: {
      signIn: '/login',
    }
  }
);

export function proxy(req, event) {
  const { pathname } = req.nextUrl;
  if (pathname.startsWith('/admin')) return authProxy(req, event);
  if (MAINTENANCE && pathname !== '/maintenance' && pathname !== '/login') {
    return NextResponse.rewrite(new URL('/maintenance', req.url));
  }
  return NextResponse.next();
}

export const config = {
  // Everything except Next internals, API routes and files with an extension
  // (images, favicon, robots.txt...).
  matcher: ["/((?!_next/|api/|.*\\.[^/]+$).*)"],
};
