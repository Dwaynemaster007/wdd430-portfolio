import type { Metadata } from 'next';
import ProjectList from '@/components/ProjectList';
import { fetchProjects } from '@/lib/api';

export const metadata: Metadata = { title: 'Open Source Projects | Thubelihle Dlamini' };

export default async function OpenSourceProjectsPage() {
  const projects = await fetchProjects('opensource');

  return (
    <>
      <h1 className="text-3xl font-bold mb-2">Open Source Projects</h1>
      <p className="text-gray-700 mb-8">Public projects whose source code anyone can read on GitHub.</p>
      <ProjectList projects={projects} />
    </>
  );
}
