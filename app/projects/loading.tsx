export default function ProjectsLoading() {
  return (
    <div role="status" aria-live="polite">
      <span className="sr-only">Loading projects…</span>
      <div className="mb-6 h-8 w-56 animate-pulse rounded bg-gray-200" />
      <div className="grid gap-6 md:grid-cols-2">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="h-40 animate-pulse rounded bg-gray-100" />
        ))}
      </div>
    </div>
  );
}
