'use client';

import { useActionState, useId } from 'react';
import Link from 'next/link';
import type { ProjectFormState } from '@/lib/actions';

type FormAction = (state: ProjectFormState, formData: FormData) => Promise<ProjectFormState>;
type FieldName = keyof NonNullable<ProjectFormState['values']>;

interface ProjectFormProps {
  action: FormAction;
  submitLabel: string;
  /** Starting values when editing an existing project. */
  initialValues?: Partial<Record<FieldName, string>>;
  /** Where Cancel goes. */
  cancelHref?: string;
}

const initialState: ProjectFormState = { message: null, errors: {} };
const currentYear = new Date().getFullYear();

const inputClass =
  'w-full rounded-md border border-gray-400 px-3 py-2 text-base text-gray-900 focus:border-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-800/30 aria-[invalid=true]:border-red-700';

/**
 * Create / edit form. The Server Action validates with Zod and returns field errors,
 * which appear under each input and are announced by screen readers (aria-live).
 */
export default function ProjectForm({
  action,
  submitLabel,
  initialValues = {},
  cancelHref = '/dashboard/projects',
}: ProjectFormProps) {
  const [state, formAction, pending] = useActionState(action, initialState);

  // Unique ids per form. Next.js keeps recently visited pages mounted (hidden) for instant back
  // navigation, so a fixed id like "title" could exist twice and labels would point at the hidden copy.
  const uid = useId();
  const fieldId = (name: string) => `${uid}-${name}`;

  // After a failed submit, show what the user typed rather than the original values.
  const values = { ...initialValues, ...state.values };
  const errors = state.errors;

  /** ids for aria-describedby: the hint (if any) and the error container. */
  const describedBy = (name: FieldName, hasHint = false) =>
    [hasHint ? fieldId(`${name}-hint`) : null, fieldId(`${name}-error`)].filter(Boolean).join(' ');

  return (
    <form action={formAction} noValidate className="max-w-2xl space-y-6" aria-describedby={fieldId('form-message')}>
      <div>
        <label htmlFor={fieldId('title')} className="mb-1 block font-semibold text-gray-900">
          Title
        </label>
        <input
          id={fieldId('title')}
          name="title"
          type="text"
          required
          maxLength={100}
          defaultValue={values.title}
          aria-invalid={errors.title ? true : undefined}
          aria-describedby={describedBy('title')}
          className={inputClass}
        />
        <FieldError id={fieldId('title-error')} messages={errors.title} />
      </div>

      <div>
        <label htmlFor={fieldId('description')} className="mb-1 block font-semibold text-gray-900">
          Description
        </label>
        <textarea
          id={fieldId('description')}
          name="description"
          rows={4}
          required
          maxLength={1000}
          defaultValue={values.description}
          aria-invalid={errors.description ? true : undefined}
          aria-describedby={describedBy('description', true)}
          className={inputClass}
        />
        <p id={fieldId('description-hint')} className="mt-1 text-sm text-gray-600">
          At least 20 characters.
        </p>
        <FieldError id={fieldId('description-error')} messages={errors.description} />
      </div>

      <div>
        <label htmlFor={fieldId('type')} className="mb-1 block font-semibold text-gray-900">
          Project type
        </label>
        <select
          id={fieldId('type')}
          name="type"
          required
          defaultValue={values.type ?? 'school'}
          aria-invalid={errors.type ? true : undefined}
          aria-describedby={describedBy('type')}
          className={inputClass}
        >
          <option value="school">School</option>
          <option value="opensource">Open Source</option>
        </select>
        <FieldError id={fieldId('type-error')} messages={errors.type} />
      </div>

      <div>
        <label htmlFor={fieldId('technologies')} className="mb-1 block font-semibold text-gray-900">
          Technologies
        </label>
        <input
          id={fieldId('technologies')}
          name="technologies"
          type="text"
          required
          defaultValue={values.technologies}
          aria-invalid={errors.technologies ? true : undefined}
          aria-describedby={describedBy('technologies', true)}
          className={inputClass}
        />
        <p id={fieldId('technologies-hint')} className="mt-1 text-sm text-gray-600">
          Separate with commas, for example: Next.js, TypeScript, Tailwind CSS
        </p>
        <FieldError id={fieldId('technologies-error')} messages={errors.technologies} />
      </div>

      <div>
        <label htmlFor={fieldId('yearCompleted')} className="mb-1 block font-semibold text-gray-900">
          Year completed
        </label>
        <input
          id={fieldId('yearCompleted')}
          name="yearCompleted"
          type="number"
          inputMode="numeric"
          required
          min={2000}
          max={currentYear}
          step={1}
          defaultValue={values.yearCompleted}
          aria-invalid={errors.yearCompleted ? true : undefined}
          aria-describedby={describedBy('yearCompleted')}
          className={`${inputClass} max-w-[10rem]`}
        />
        <FieldError id={fieldId('yearCompleted-error')} messages={errors.yearCompleted} />
      </div>

      <div>
        <label htmlFor={fieldId('link')} className="mb-1 block font-semibold text-gray-900">
          Project link <span className="font-normal text-gray-600">(optional)</span>
        </label>
        <input
          id={fieldId('link')}
          name="link"
          type="url"
          placeholder="https://"
          defaultValue={values.link}
          aria-invalid={errors.link ? true : undefined}
          aria-describedby={describedBy('link')}
          className={inputClass}
        />
        <FieldError id={fieldId('link-error')} messages={errors.link} />
      </div>

      {/* Form-level message, e.g. "Please fix the highlighted fields" or a database error. */}
      <div id={fieldId('form-message')} aria-live="polite" aria-atomic="true">
        {state.message && (
          <p className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-red-800">{state.message}</p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={pending}
          aria-disabled={pending}
          className="rounded-md bg-blue-800 px-5 py-2.5 font-semibold text-white hover:bg-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending ? 'Saving…' : submitLabel}
        </button>
        <Link href={cancelHref} className="font-semibold text-blue-800 underline-offset-4 hover:underline">
          Cancel
        </Link>
      </div>
    </form>
  );
}

/** Error container that is always in the page, so screen readers announce new messages. */
function FieldError({ id, messages }: { id: string; messages?: string[] }) {
  return (
    <div id={id} aria-live="polite" aria-atomic="true" className="mt-1 text-sm text-red-700">
      {messages?.map((message) => (
        <p key={message}>{message}</p>
      ))}
    </div>
  );
}
