import { Suspense } from 'react';
import type { Metadata } from 'next';
import LoginForm from '@/components/LoginForm';

export const metadata: Metadata = {
  title: 'Sign in',
  description: 'Sign in to manage the projects in this portfolio.',
  robots: { index: false }, // No reason for search engines to list the login page
};

export default function LoginPage() {
  return (
    <main className="mx-auto w-full max-w-md px-4 py-16">
      <h1 className="text-3xl font-bold mb-2">Sign in</h1>
      <p className="text-gray-700 mb-8">Sign in to add, edit and delete projects.</p>
      <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
        {/* LoginForm reads ?callbackUrl, so it renders inside Suspense. */}
        <Suspense fallback={<p className="text-gray-700">Loading…</p>}>
          <LoginForm />
        </Suspense>
      </div>
    </main>
  );
}
