import ProjectList from './ProjectList';
import { fetchProjects } from '@/lib/api';
import type { ProjectType } from '@/lib/projects-db';

interface ProjectsGridProps {
  /** Show only projects of this type; omit for all projects. */
  type?: ProjectType;
}

/**
 * Async Server Component that fetches projects from /api/projects and renders them.
 * Pages wrap it in <Suspense> so their heading shows instantly while the data streams in.
 */
export default async function ProjectsGrid({ type }: ProjectsGridProps) {
  const projects = await fetchProjects(type);

  if (projects.length === 0) {
    return <p className="text-gray-700">No projects to show yet.</p>;
  }

  return <ProjectList projects={projects} />;
}

/** Placeholder cards shown while ProjectsGrid is loading. */
export function ProjectsGridSkeleton() {
  return (
    <div role="status" aria-live="polite" className="grid gap-6 md:grid-cols-2">
      <span className="sr-only">Loading projects…</span>
      {Array.from({ length: 4 }, (_, i) => (
        <div key={i} className="h-40 animate-pulse rounded bg-gray-100" />
      ))}
    </div>
  );
}
