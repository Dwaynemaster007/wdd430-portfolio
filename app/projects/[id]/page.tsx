import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProjectById, type Project } from '@/lib/projects-db';

type Props = {
  params: Promise<{ id: string }>;
};

const TYPE_LABELS = { school: 'School project', opensource: 'Open source project' } as const;

/** Only whole-number ids can exist, so anything else skips the database. */
async function findProject(id: string): Promise<Project | null> {
  return /^\d+$/.test(id) ? getProjectById(Number(id)) : null;
}

/** Shortens text for a meta description (search results show about 160 characters). */
function summarize(text: string, max = 160): string {
  return text.length <= max ? text : `${text.slice(0, max - 1).trimEnd()}…`;
}

// Title, description and Open Graph tags built from the project in the database.
// Projects don't have their own images yet, so shared links use the site's preview image.
// (Setting openGraph here replaces the inherited one, so the image has to be listed again.)
const SITE_IMAGE = '/opengraph-image.png';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = await findProject(id);

  if (!project) {
    return {
      title: 'Project Not Found',
      description: 'The requested project could not be found.',
    };
  }

  const description = summarize(project.description);

  return {
    title: project.title,
    description,
    openGraph: {
      title: project.title,
      description,
      type: 'article',
      images: [SITE_IMAGE],
    },
  };
}

async function ProjectDetails({ params }: Props) {
  const { id } = await params;
  const project = await findProject(id);
  if (!project) notFound();

  return (
    <article>
      <p className="text-sm font-semibold uppercase tracking-wide text-blue-800">{TYPE_LABELS[project.type]}</p>
      <h1 className="text-3xl font-bold mt-1 mb-4">{project.title}</h1>
      <p className="text-lg text-gray-700 mb-6 max-w-3xl">{project.description}</p>

      <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-[auto_1fr] mb-8">
        <dt className="font-semibold">Technologies</dt>
        <dd className="text-gray-700">{project.technologies.join(', ')}</dd>
        {project.yearCompleted && (
          <>
            <dt className="font-semibold">Completed</dt>
            <dd className="text-gray-700">{project.yearCompleted}</dd>
          </>
        )}
      </dl>

      <div className="flex flex-wrap items-center gap-6">
        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md bg-blue-800 px-5 py-2.5 font-semibold text-white hover:bg-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
          >
            View project<span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
        <Link href="/projects" className="font-semibold text-blue-800 underline-offset-4 hover:underline">
          Back to all projects
        </Link>
      </div>
    </article>
  );
}

// Public and read-only: editing happens in the dashboard.
export default function ProjectPage({ params }: Props) {
  return (
    <Suspense fallback={<p className="text-gray-700">Loading project…</p>}>
      <ProjectDetails params={params} />
    </Suspense>
  );
}
