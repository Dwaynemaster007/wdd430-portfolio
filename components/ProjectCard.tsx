import Link from 'next/link';
import { DeleteButton, EditButton } from './ProjectActions';

interface ProjectCardProps {
  /** Database id: links the title to the project page and is needed for Edit and Delete. */
  id?: number;
  title: string;
  description: string;
  technologies: string[];
  link?: string;
  yearCompleted?: number;
  /** Show Edit and Delete controls (only on dashboard pages). */
  showActions?: boolean;
}

export default function ProjectCard({
  id,
  title,
  description,
  technologies,
  link,
  yearCompleted,
  showActions = false,
}: ProjectCardProps) {
  return (
    <article className="flex flex-col p-5 border-l-4 border-blue-700 bg-gray-50 rounded shadow-sm">
      <h3 className="text-xl font-bold mb-2 text-gray-900">
        {id !== undefined ? (
          <Link href={`/projects/${id}`} className="underline-offset-4 hover:text-blue-800 hover:underline">
            {title}
          </Link>
        ) : (
          title
        )}
      </h3>
      <p className="text-gray-700 mb-3">{description}</p>
      <p className="text-sm text-gray-700">
        <strong>Technologies:</strong> {technologies.join(', ')}
      </p>
      {yearCompleted && (
        <p className="text-sm text-gray-700">
          <strong>Completed:</strong> {yearCompleted}
        </p>
      )}
      {link && (
        <p className="mt-3">
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-800 font-semibold underline-offset-4 hover:underline"
          >
            View Project<span className="sr-only">: {title} (opens in a new tab)</span>
          </a>
        </p>
      )}
      {showActions && id !== undefined && (
        <div className="mt-4 flex items-center gap-5 border-t border-gray-200 pt-3">
          <EditButton id={id} title={title} />
          <DeleteButton id={id} title={title} />
        </div>
      )}
    </article>
  );
}
