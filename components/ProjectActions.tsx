'use client';

import Link from 'next/link';
import { useFormStatus } from 'react-dom';
import { deleteProject } from '@/lib/actions';

interface ProjectActionProps {
  id: number;
  title: string;
}

/** Link to the dashboard edit page. Only rendered on dashboard routes. */
export function EditButton({ id, title }: ProjectActionProps) {
  return (
    <Link
      href={`/dashboard/projects/${id}/edit`}
      className="font-semibold text-blue-800 underline-offset-4 hover:underline"
    >
      Edit<span className="sr-only"> {title}</span>
    </Link>
  );
}

function DeleteSubmit({ title }: { title: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="font-semibold text-red-700 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 disabled:opacity-60"
    >
      {pending ? 'Deleting…' : 'Delete'}
      <span className="sr-only"> {title}</span>
    </button>
  );
}

/**
 * Deletes one project after the user confirms. bind() passes this project's id to the action,
 * and the action itself checks that the owner is signed in.
 */
export function DeleteButton({ id, title }: ProjectActionProps) {
  const deleteWithId = deleteProject.bind(null, String(id));

  return (
    <form
      action={deleteWithId}
      onSubmit={(event) => {
        if (!window.confirm(`Delete "${title}"? This can't be undone.`)) event.preventDefault();
      }}
    >
      <DeleteSubmit title={title} />
    </form>
  );
}
