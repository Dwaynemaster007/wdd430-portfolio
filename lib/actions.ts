'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import {
  deleteProjectById,
  insertProject,
  updateProjectById,
  type ProjectInput,
} from '@/lib/projects-db';

// ---------- Validation ----------

const currentYear = new Date().getFullYear();

const ProjectFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, { error: 'Title must be at least 3 characters.' })
    .max(100, { error: 'Title must be 100 characters or fewer.' }),
  description: z
    .string()
    .trim()
    .min(20, { error: 'Description must be at least 20 characters.' })
    .max(1000, { error: 'Description must be 1,000 characters or fewer.' }),
  type: z.enum(['school', 'opensource'], { error: 'Choose School or Open Source.' }),
  // "Next.js, React , TypeScript" → ['Next.js', 'React', 'TypeScript']
  technologies: z
    .string()
    .transform((value) =>
      value
        .split(',')
        .map((tech) => tech.trim())
        .filter(Boolean)
    )
    .pipe(
      z
        .array(z.string().max(40, { error: 'Each technology must be 40 characters or fewer.' }))
        .min(1, { error: 'Enter at least one technology.' })
        .max(15, { error: 'Enter 15 technologies or fewer.' })
    ),
  yearCompleted: z.coerce
    .number({ error: 'Enter the year as a number.' })
    .int({ error: 'Enter a whole year, like 2026.' })
    .min(2000, { error: 'Year must be 2000 or later.' })
    .max(currentYear, { error: `Year can't be later than ${currentYear}.` }),
  // Optional: an empty box means "no link".
  link: z
    .string()
    .trim()
    .transform((value) => (value === '' ? undefined : value))
    .pipe(z.url({ error: 'Enter a full URL, starting with https://' }).optional()),
});

type FieldName = keyof z.input<typeof ProjectFormSchema>;

/** What the form receives back from an action (shared with useActionState in the form). */
export interface ProjectFormState {
  message: string | null;
  errors: Partial<Record<FieldName, string[]>>;
  /** What the user typed, so the form can refill itself after a failed submit. */
  values?: Partial<Record<FieldName, string>>;
}

function readForm(formData: FormData): Record<FieldName, string> {
  const get = (name: FieldName) => {
    const value = formData.get(name);
    return typeof value === 'string' ? value : '';
  };
  return {
    title: get('title'),
    description: get('description'),
    type: get('type'),
    technologies: get('technologies'),
    yearCompleted: get('yearCompleted'),
    link: get('link'),
  };
}

/** Validates the form; returns either clean input or a state describing what to fix. */
function validate(formData: FormData): { input: ProjectInput } | { state: ProjectFormState } {
  const values = readForm(formData);
  const result = ProjectFormSchema.safeParse(values);

  if (!result.success) {
    return {
      state: {
        message: 'Please fix the highlighted fields and try again.',
        errors: z.flattenError(result.error).fieldErrors,
        values,
      },
    };
  }

  return { input: result.data };
}

/** Accepts only positive whole-number ids, like the API routes. */
function parseId(id: string): number | null {
  return /^\d+$/.test(id) && Number(id) > 0 ? Number(id) : null;
}

// ---------- Actions ----------

export async function createProject(
  _prevState: ProjectFormState,
  formData: FormData
): Promise<ProjectFormState> {
  const checked = validate(formData);
  if ('state' in checked) return checked.state;

  try {
    await insertProject(checked.input);
  } catch (error) {
    console.error('createProject failed:', error);
    return {
      message: 'Database error: the project could not be saved. Please try again.',
      errors: {},
      values: readForm(formData),
    };
  }

  // Outside the try block: redirect() works by throwing, so catch would swallow it.
  revalidatePath('/projects');
  redirect('/projects');
}

export async function updateProject(
  id: string,
  _prevState: ProjectFormState,
  formData: FormData
): Promise<ProjectFormState> {
  const projectId = parseId(id);
  if (projectId === null) return { message: 'That project does not exist.', errors: {} };

  const checked = validate(formData);
  if ('state' in checked) return checked.state;

  try {
    const updated = await updateProjectById(projectId, checked.input);
    if (!updated) return { message: 'That project no longer exists.', errors: {} };
  } catch (error) {
    console.error('updateProject failed:', error);
    return {
      message: 'Database error: your changes could not be saved. Please try again.',
      errors: {},
      values: readForm(formData),
    };
  }

  revalidatePath('/projects');
  redirect('/projects');
}

export async function deleteProject(id: string): Promise<void> {
  const projectId = parseId(id);
  if (projectId === null) throw new Error('Invalid project id.');

  try {
    await deleteProjectById(projectId);
  } catch (error) {
    console.error('deleteProject failed:', error);
    // Caught by app/projects/error.tsx, which shows a friendly message and a "Try again" button.
    throw new Error('Database error: the project could not be deleted.');
  }

  revalidatePath('/projects');
}
