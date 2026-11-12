// Temporary in-memory "database" for portfolio projects.
// In Week 03 this module is replaced with PostgreSQL queries that keep the same exports.

export type ProjectType = 'opensource' | 'school';

export interface Project {
  id: number;
  title: string;
  description: string;
  type: ProjectType;
  technologies: string[];
  link?: string;
}

const github = 'https://github.com/dwaynemaster007';

export const projects: Project[] = [
  {
    id: 1,
    title: 'Sacrament Meeting Planner',
    description:
      'A Next.js app for planning, viewing and printing sacrament meeting programs, with typed API routes and nested layouts.',
    type: 'school',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    link: `${github}/sacrament-meetings`,
  },
  {
    id: 2,
    title: 'Books API',
    description: 'A RESTful Express and Node.js API for managing a collection of books, built for CSE 341 Web Services.',
    type: 'school',
    technologies: ['Node.js', 'Express', 'MongoDB', 'REST'],
    link: `${github}/cse341-books`,
  },
  {
    id: 3,
    title: 'The First Paycheck',
    description:
      'A multi-page website teaching personal finance basics to young professionals, including an interactive budget calculator.',
    type: 'school',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    link: `${github}/wdd131`,
  },
  {
    id: 4,
    title: 'WDD 430 Portfolio',
    description: 'This portfolio site: a public Next.js App Router project with typed components and API routes.',
    type: 'opensource',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    link: `${github}/wdd430-portfolio`,
  },
  {
    id: 5,
    title: 'Filtered Temples',
    description: 'A responsive image gallery of temples with JavaScript filters for old, new, large and small temples.',
    type: 'opensource',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    link: `${github}/wdd131`,
  },
];

/** All projects, or only those of the given type. */
export function getProjects(type?: string | null): Project[] {
  if (type) return projects.filter((p) => p.type === type);
  return projects;
}

/** One project by id, or null if it does not exist. */
export function getProjectById(id: number): Project | null {
  return projects.find((p) => p.id === id) ?? null;
}
