import type { Metadata } from 'next';
import ProjectForm from '@/components/ProjectForm';
import { createProject } from '@/lib/actions';

export const metadata: Metadata = { title: 'Add a project', robots: { index: false } };

export default function NewProjectPage() {
  return (
    <>
      <h1 className="text-3xl font-bold mb-2">Add a project</h1>
      <p className="text-gray-700 mb-8">All fields are required except the link.</p>
      <ProjectForm action={createProject} submitLabel="Add project" cancelHref="/dashboard/projects" />
    </>
  );
}
