import { Suspense } from 'react';
import type { Metadata } from 'next';
import ProjectsGrid, { ProjectsGridSkeleton } from '@/components/ProjectsGrid';

export const metadata: Metadata = { title: 'School Projects | Thubelihle Dlamini' };

export default function SchoolProjectsPage() {
  return (
    <>
      <h1 className="text-3xl font-bold mb-2">School Projects</h1>
      <p className="text-gray-700 mb-8">Assignments from my BYU-Pathway software development courses.</p>
      <Suspense fallback={<ProjectsGridSkeleton />}>
        <ProjectsGrid type="school" />
      </Suspense>
    </>
  );
}
