import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { getProjects } from '@/lib/projects-db';

export const metadata: Metadata = { title: 'Dashboard', robots: { index: false } };

async function ProjectCounts() {
  const projects = await getProjects();
  const school = projects.filter((project) => project.type === 'school').length;

  return (
    <dl className="grid gap-4 sm:grid-cols-3 mb-8">
      {[
        ['Projects', projects.length],
        ['School', school],
        ['Open source', projects.length - school],
      ].map(([label, value]) => (
        <div key={label} className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
          <dt className="text-sm font-semibold text-gray-700">{label}</dt>
          <dd className="mt-1 text-3xl font-bold text-blue-800">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function DashboardPage() {
  return (
    <>
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      <Suspense fallback={<p className="text-gray-700 mb-8">Counting projects…</p>}>
        <ProjectCounts />
      </Suspense>
      <div className="flex flex-wrap gap-4">
        <Link
          href="/dashboard/projects/new"
          className="rounded-md bg-blue-800 px-5 py-2.5 font-semibold text-white hover:bg-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
        >
          Add project
        </Link>
        <Link
          href="/dashboard/projects"
          className="rounded-md border border-gray-300 bg-white px-5 py-2.5 font-semibold text-gray-800 hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
        >
          Manage projects
        </Link>
      </div>
    </>
  );
}
