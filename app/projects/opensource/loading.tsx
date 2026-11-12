// Shown instantly while /projects/opensource loads its data (full-page streaming).
// It lives in the opensource folder, so it only applies to this route and its children.
export default function OpenSourceLoading() {
  return (
    <div role="status" aria-live="polite">
      <span className="sr-only">Loading open source projects…</span>
      <div className="mb-3 h-9 w-72 animate-pulse rounded bg-gray-200" />
      <div className="mb-8 h-5 w-96 max-w-full animate-pulse rounded bg-gray-100" />
      <div className="grid gap-6 md:grid-cols-2">
        {Array.from({ length: 2 }, (_, i) => (
          <div key={i} className="h-44 animate-pulse rounded border-l-4 border-gray-200 bg-gray-100" />
        ))}
      </div>
    </div>
  );
}
