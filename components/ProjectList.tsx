import ProjectCard from './ProjectCard';
import type { Project } from '@/lib/projects-db';

/** The home page passes a few hand-written projects without database ids, so id and type are optional here. */
type ListedProject = Omit<Project, 'id' | 'type'> & Partial<Pick<Project, 'id' | 'type'>>;

interface ProjectListProps {
  projects: ListedProject[];
  /** Show Edit and Delete on each card. */
  showActions?: boolean;
}

export default function ProjectList({ projects, showActions = false }: ProjectListProps) {
  return (
    <section aria-label="Projects" className="grid gap-6 md:grid-cols-2">
      {projects.map((project) => (
        <ProjectCard key={project.id ?? project.title} {...project} showActions={showActions} />
      ))}
    </section>
  );
}
