import { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProjectForm from '@/components/ProjectForm';
import { updateProject } from '@/lib/actions';
import { getProjectById } from '@/lib/projects-db';

export const metadata: Metadata = { title: 'Edit project', robots: { index: false } };

type Params = Promise<{ id: string }>;

async function EditProjectForm({ params }: { params: Params }) {
  const { id } = await params;
  // Only digits count as an id; anything else shows the not-found page without a database call.
  const project = /^\d+$/.test(id) ? await getProjectById(Number(id)) : null;
  if (!project) notFound();

  // bind() fixes the first argument, so the action knows which project to update.
  const updateWithId = updateProject.bind(null, id);

  return (
    <ProjectForm
      action={updateWithId}
      submitLabel="Save changes"
      cancelHref="/dashboard/projects"
      initialValues={{
        title: project.title,
        description: project.description,
        type: project.type,
        technologies: project.technologies.join(', '),
        yearCompleted: project.yearCompleted ? String(project.yearCompleted) : '',
        link: project.link ?? '',
      }}
    />
  );
}

export default function EditProjectPage({ params }: { params: Params }) {
  return (
    <>
      <h1 className="text-3xl font-bold mb-8">Edit project</h1>
      <Suspense fallback={<p className="text-gray-700">Loading project…</p>}>
        <EditProjectForm params={params} />
      </Suspense>
    </>
  );
}
