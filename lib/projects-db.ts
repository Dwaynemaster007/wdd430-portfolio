import { sql } from '@vercel/postgres';

// Projects are stored in a Neon (serverless PostgreSQL) database provisioned through Vercel.
// The connection string comes from the POSTGRES_URL environment variable.
// The exports keep the same names as the old in-memory module, but the functions are now async.

export type ProjectType = 'opensource' | 'school';

export interface Project {
  id: number;
  title: string;
  description: string;
  type: ProjectType;
  technologies: string[];
  link?: string;
}

/** Shape of a row in the projects table (link is NULL when a project has no URL). */
interface ProjectRow {
  id: number;
  title: string;
  description: string;
  type: ProjectType;
  technologies: string[];
  link: string | null;
}

/** Converts a database row into the Project shape the app uses (NULL link becomes undefined). */
function toProject(row: ProjectRow): Project {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    type: row.type,
    technologies: row.technologies,
    ...(row.link ? { link: row.link } : {}),
  };
}

/** All projects, or only those of the given type. */
export async function getProjects(type?: string | null): Promise<Project[]> {
  // The sql tagged template sends ${type} as a query parameter, so user input can't inject SQL.
  const { rows } = type
    ? await sql<ProjectRow>`SELECT * FROM projects WHERE type = ${type} ORDER BY id`
    : await sql<ProjectRow>`SELECT * FROM projects ORDER BY id`;

  return rows.map(toProject);
}

/** One project by id, or null if it does not exist. */
export async function getProjectById(id: number): Promise<Project | null> {
  if (id > 2147483647) return null; // larger than PostgreSQL's integer type, so it can't exist
  const { rows } = await sql<ProjectRow>`SELECT * FROM projects WHERE id = ${id}`;
  return rows[0] ? toProject(rows[0]) : null;
}
