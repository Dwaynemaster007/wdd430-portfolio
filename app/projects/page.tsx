import type { Metadata } from 'next';
import ProjectList from '@/components/ProjectList';
import { fetchProjects } from '@/lib/api';

export const metadata: Metadata = { title: 'Projects | Thubelihle Dlamini' };

export default async function ProjectsPage() {
  const projects = await fetchProjects();

  return (
    <>
      <h1 className="text-3xl font-bold mb-2">Projects</h1>
      <p className="text-gray-700 mb-8">Everything I have built, from coursework to public projects.</p>
      <ProjectList projects={projects} />
    </>
  );
}
