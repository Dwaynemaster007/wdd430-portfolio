import ProjectList from './ProjectList';
import Pagination from './Pagination';
import { fetchFilteredProjects, fetchProjectsPages } from '@/lib/projects-db';

export interface ProjectSearchParams {
  query?: string | string[];
  page?: string | string[];
}

interface ProjectResultsProps {
  searchParams: Promise<ProjectSearchParams>;
}

/** Validates the raw URL values before they reach the database. */
function parseSearchParams(raw: ProjectSearchParams): { query: string; page: number } {
  const first = (value?: string | string[]) => (Array.isArray(value) ? value[0] : value) ?? '';
  const query = first(raw.query).trim().slice(0, 100);
  const page = Number.parseInt(first(raw.page), 10);
  return { query, page: Number.isInteger(page) && page > 0 ? page : 1 };
}

/** Async Server Component: reads ?query and ?page, then queries the database for one page of results. */
export default async function ProjectResults({ searchParams }: ProjectResultsProps) {
  const { query, page } = parseSearchParams(await searchParams);
  const totalPages = await fetchProjectsPages(query);
  const currentPage = Math.min(page, totalPages);
  const projects = await fetchFilteredProjects(query, currentPage);

  return (
    <>
      {projects.length === 0 ? (
        <p className="text-gray-700">
          No projects match &ldquo;{query}&rdquo;. Try another word, such as a technology like &ldquo;React&rdquo;.
        </p>
      ) : (
        <ProjectList projects={projects} showActions />
      )}
      <Pagination totalPages={totalPages} />
    </>
  );
}
