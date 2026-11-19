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
  yearCompleted?: number;
}

/** Shape of a row in the projects table (link is NULL when a project has no URL). */
interface ProjectRow {
  id: number;
  title: string;
  description: string;
  type: ProjectType;
  technologies: string[];
  link: string | null;
  year_completed: number | null;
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
    ...(row.year_completed ? { yearCompleted: row.year_completed } : {}),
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

// ---------- Search and pagination ----------

export const ITEMS_PER_PAGE = 6;

/** Builds an ILIKE pattern that matches the search text literally (a typed % or _ is not a wildcard). */
function toSearchPattern(query: string): string {
  return `%${query.replace(/[\\%_]/g, (ch) => `\\${ch}`)}%`;
}

/**
 * One page of projects whose title, description or technologies contain the query
 * (case-insensitive). An empty query matches every project.
 */
export async function fetchFilteredProjects(query: string, currentPage: number): Promise<Project[]> {
  const pattern = toSearchPattern(query);
  const offset = (currentPage - 1) * ITEMS_PER_PAGE;

  const { rows } = await sql<ProjectRow>`
    SELECT * FROM projects
    WHERE title ILIKE ${pattern}
       OR description ILIKE ${pattern}
       OR array_to_string(technologies, ' ') ILIKE ${pattern}
    ORDER BY id
    LIMIT ${ITEMS_PER_PAGE} OFFSET ${offset}`;

  return rows.map(toProject);
}

/** Total number of result pages for the query (at least 1, so the pager always has a page). */
export async function fetchProjectsPages(query: string): Promise<number> {
  const pattern = toSearchPattern(query);

  const { rows } = await sql<{ count: string }>`
    SELECT COUNT(*) FROM projects
    WHERE title ILIKE ${pattern}
       OR description ILIKE ${pattern}
       OR array_to_string(technologies, ' ') ILIKE ${pattern}`;

  return Math.max(1, Math.ceil(Number(rows[0].count) / ITEMS_PER_PAGE));
}

// ---------- Create, update and delete (called from the Server Actions in lib/actions.ts) ----------

/** The fields a user can set on a project. */
export interface ProjectInput {
  title: string;
  description: string;
  type: ProjectType;
  technologies: string[];
  yearCompleted: number;
  link?: string;
}

/**
 * The sql template only accepts single values, so a list of technologies is sent as a JSON
 * string and turned into a Postgres TEXT[] inside the query. Values stay parameterised (no SQL injection).
 */
function toJsonArray(values: string[]): string {
  return JSON.stringify(values);
}

/** Inserts a project and returns its new id. */
export async function insertProject(input: ProjectInput): Promise<number> {
  const { rows } = await sql<{ id: number }>`
    INSERT INTO projects (title, description, type, technologies, link, year_completed)
    VALUES (${input.title}, ${input.description}, ${input.type}, ARRAY(SELECT jsonb_array_elements_text(${toJsonArray(input.technologies)}::jsonb)),
            ${input.link ?? null}, ${input.yearCompleted})
    RETURNING id`;
  return rows[0].id;
}

/** Updates a project. Returns false if no project has that id. */
export async function updateProjectById(id: number, input: ProjectInput): Promise<boolean> {
  if (id > 2147483647) return false;
  const { rowCount } = await sql`
    UPDATE projects
    SET title = ${input.title},
        description = ${input.description},
        type = ${input.type},
        technologies = ARRAY(SELECT jsonb_array_elements_text(${toJsonArray(input.technologies)}::jsonb)),
        link = ${input.link ?? null},
        year_completed = ${input.yearCompleted}
    WHERE id = ${id}`;
  return (rowCount ?? 0) > 0;
}

/** Deletes a project. Returns false if no project has that id. */
export async function deleteProjectById(id: number): Promise<boolean> {
  if (id > 2147483647) return false;
  const { rowCount } = await sql`DELETE FROM projects WHERE id = ${id}`;
  return (rowCount ?? 0) > 0;
}
