import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import ProjectList from '@/components/ProjectList';
import { ProjectsGridSkeleton } from '@/components/ProjectsGrid';
import { getProjects } from '@/lib/projects-db';

export const metadata: Metadata = { title: 'Manage projects', robots: { index: false } };

async function ManagedProjects() {
  const projects = await getProjects();
  if (projects.length === 0) {
    return <p className="text-gray-700">No projects yet. Add your first one.</p>;
  }
  return <ProjectList projects={projects} showActions />;
}

export default function ManageProjectsPage() {
  return (
    <>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">Manage projects</h1>
          <p className="text-gray-700">Edit or delete projects. Changes appear on the public pages straight away.</p>
        </div>
        <Link
          href="/dashboard/projects/new"
          className="rounded-md bg-blue-800 px-4 py-2 font-semibold text-white hover:bg-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
        >
          Add project
        </Link>
      </div>
      <Suspense fallback={<ProjectsGridSkeleton />}>
        <ManagedProjects />
      </Suspense>
    </>
  );
}
