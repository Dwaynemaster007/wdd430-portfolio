import { Suspense } from 'react';
import type { Metadata } from 'next';
import ProjectsGrid, { ProjectsGridSkeleton } from '@/components/ProjectsGrid';

export const metadata: Metadata = { title: 'Open Source Projects | Thubelihle Dlamini' };

export default function OpenSourceProjectsPage() {
  return (
    <>
      <h1 className="text-3xl font-bold mb-2">Open Source Projects</h1>
      <p className="text-gray-700 mb-8">Public projects whose source code anyone can read on GitHub.</p>
      <Suspense fallback={<ProjectsGridSkeleton />}>
        <ProjectsGrid type="opensource" />
      </Suspense>
    </>
  );
}
