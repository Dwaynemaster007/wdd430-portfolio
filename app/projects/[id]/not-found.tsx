import Link from 'next/link';

export default function ProjectNotFound() {
  return (
    <div className="py-8">
      <h1 className="text-3xl font-bold mb-2">Project not found</h1>
      <p className="text-gray-700 mb-6">That project doesn&apos;t exist, or it may have been deleted.</p>
      <Link href="/projects" className="font-semibold text-blue-800 underline-offset-4 hover:underline">
        Back to all projects
      </Link>
    </div>
  );
}
