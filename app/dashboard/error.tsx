'use client'; // Error boundaries must be Client Components

import { useEffect } from 'react';
import Link from 'next/link';

interface ProjectsErrorProps {
  error: Error & { digest?: string };
  /** Re-fetches and re-renders the section (this Next.js version calls it retry, not reset). */
  retry: () => void;
}

/** Catches errors thrown anywhere under /dashboard (for example, a failed delete). */
export default function DashboardError({ error, retry }: ProjectsErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div role="alert" className="rounded-md border border-red-200 bg-red-50 p-6">
      <h2 className="text-2xl font-bold text-red-800 mb-2">Something went wrong</h2>
      <p className="text-gray-800 mb-6">
        We couldn&apos;t complete that request. Please try again in a moment.
      </p>
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={() => retry()}
          className="rounded-md bg-blue-800 px-5 py-2.5 font-semibold text-white hover:bg-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
        >
          Try again
        </button>
        <Link href="/dashboard/projects" className="font-semibold text-blue-800 underline-offset-4 hover:underline">
          Back to manage projects
        </Link>
      </div>
    </div>
  );
}
