import { Suspense } from 'react';
import type { Metadata } from 'next';
import ProjectSearch, { ProjectSearchFallback } from '@/components/ProjectSearch';
import ProjectResults, { type ProjectSearchParams } from '@/components/ProjectResults';
import { ProjectsGridSkeleton } from '@/components/ProjectsGrid';

export const metadata: Metadata = { title: 'Projects | Thubelihle Dlamini' };

interface ProjectsPageProps {
  searchParams: Promise<ProjectSearchParams>;
}

// Dynamic rendering: results are queried from the database on every request, using ?query and ?page.
// The heading renders immediately; the search box and results stream in inside <Suspense>.
export default function ProjectsPage({ searchParams }: ProjectsPageProps) {
  return (
    <>
      <h1 className="text-3xl font-bold mb-2">Projects</h1>
      <p className="text-gray-700 mb-6">Everything I have built, from coursework to public projects.</p>

      <Suspense fallback={<ProjectSearchFallback />}>
        <ProjectSearch placeholder="Search by title, description or technology…" />
      </Suspense>

      <Suspense fallback={<ProjectsGridSkeleton />}>
        <ProjectResults searchParams={searchParams} />
      </Suspense>
    </>
  );
}
