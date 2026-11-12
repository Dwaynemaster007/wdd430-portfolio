import { Suspense } from 'react';
import type { Metadata } from 'next';
import ProjectsGrid, { ProjectsGridSkeleton } from '@/components/ProjectsGrid';

export const metadata: Metadata = { title: 'Projects | Thubelihle Dlamini' };

export default function ProjectsPage() {
  return (
    <>
      <h1 className="text-3xl font-bold mb-2">Projects</h1>
      <p className="text-gray-700 mb-8">Everything I have built, from coursework to public projects.</p>
      <Suspense fallback={<ProjectsGridSkeleton />}>
        <ProjectsGrid />
      </Suspense>
    </>
  );
}
