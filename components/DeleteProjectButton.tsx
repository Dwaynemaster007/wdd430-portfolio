'use client';

import { useFormStatus } from 'react-dom';
import { deleteProject } from '@/lib/actions';

interface DeleteProjectButtonProps {
  id: number;
  title: string;
}

function SubmitButton({ title }: { title: string }) {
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

/** Deletes one project after the user confirms. bind() passes this project's id to the action. */
export default function DeleteProjectButton({ id, title }: DeleteProjectButtonProps) {
  const deleteWithId = deleteProject.bind(null, String(id));

  return (
    <form
      action={deleteWithId}
      onSubmit={(event) => {
        if (!window.confirm(`Delete "${title}"? This can't be undone.`)) event.preventDefault();
      }}
    >
      <SubmitButton title={title} />
    </form>
  );
}
