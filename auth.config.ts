import type { NextAuthConfig } from 'next-auth';

// Settings shared by proxy.ts and auth.ts. Kept free of bcrypt and database code,
// so the proxy that runs before every request stays small.
export const authConfig = {
  pages: {
    signIn: '/login',
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = Boolean(auth?.user);
      const isOnDashboard = nextUrl.pathname === '/dashboard' || nextUrl.pathname.startsWith('/dashboard/');

      // Returning false sends visitors to /login?callbackUrl=..., so they come back after signing in.
      if (isOnDashboard) return isLoggedIn;

      // Someone already signed in has no reason to see the login page.
      if (isLoggedIn && nextUrl.pathname === '/login') {
        return Response.redirect(new URL('/dashboard', nextUrl));
      }

      return true;
    },
  },
  providers: [], // Added in auth.ts
} satisfies NextAuthConfig;
