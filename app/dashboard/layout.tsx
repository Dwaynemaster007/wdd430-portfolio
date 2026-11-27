import { Suspense } from 'react';
import NavLinks, { type NavLinkItem } from '@/components/NavLinks';
import SignOutButton from '@/components/SignOutButton';
import { auth } from '@/auth';

const dashboardLinks: NavLinkItem[] = [
  { href: '/dashboard', label: 'Overview', exact: true },
  { href: '/dashboard/projects', label: 'Manage projects' },
];

/** Who is signed in. Reading the session is per-request, so it streams in inside Suspense. */
async function SignedInAs() {
  const session = await auth();
  return session?.user?.email ? (
    <p className="text-sm text-gray-700">
      Signed in as <strong>{session.user.email}</strong>
    </p>
  ) : null;
}

// Everything under /dashboard is private: proxy.ts sends signed-out visitors to /login,
// and every Server Action checks the session again before changing data.
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="max-w-5xl mx-auto w-full px-4 py-12">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-blue-100 bg-blue-50 px-4 py-3">
        <Suspense fallback={<p className="text-sm text-gray-700">Dashboard</p>}>
          <SignedInAs />
        </Suspense>
        <SignOutButton />
      </div>
      <div className="mb-8">
        <NavLinks links={dashboardLinks} ariaLabel="Dashboard" variant="section" />
      </div>
      {children}
    </main>
  );
}
