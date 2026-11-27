import { Suspense } from 'react';
import type { Metadata } from 'next';
import ProjectSearch, { ProjectSearchFallback } from '@/components/ProjectSearch';
import ProjectResults, { type ProjectSearchParams } from '@/components/ProjectResults';
import { ProjectsGridSkeleton } from '@/components/ProjectsGrid';

export const metadata: Metadata = { title: 'Projects' };

interface ProjectsPageProps {
  searchParams: Promise<ProjectSearchParams>;
}

// Dynamic rendering: results are queried from the database on every request, using ?query and ?page.
// The heading renders immediately; the search box and results stream in inside <Suspense>.
// Public and read-only: adding, editing and deleting happen in the dashboard.
export default function ProjectsPage({ searchParams }: ProjectsPageProps) {
  return (
    <>
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Projects</h1>
        <p className="text-gray-700">Everything I have built, from coursework to public projects.</p>
      </div>

      <Suspense fallback={<ProjectSearchFallback />}>
        <ProjectSearch placeholder="Search by title, description or technology…" />
      </Suspense>

      <Suspense fallback={<ProjectsGridSkeleton />}>
        <ProjectResults searchParams={searchParams} />
      </Suspense>
    </>
  );
}
