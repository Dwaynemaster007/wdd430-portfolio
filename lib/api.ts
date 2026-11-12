import { headers } from 'next/headers';
import type { Project } from './projects-db';

/** Server Components need an absolute URL to call this app's own API routes. */
async function getBaseUrl(): Promise<string> {
  const h = await headers();
  const host = h.get('x-forwarded-host') ?? h.get('host') ?? 'localhost:3000';
  const protocol = h.get('x-forwarded-proto') ?? (host.startsWith('localhost') ? 'http' : 'https');
  return `${protocol}://${host}`;
}

/** Fetches /api/projects, optionally filtered by type. */
export async function fetchProjects(type?: 'opensource' | 'school'): Promise<Project[]> {
  const query = type ? `?type=${type}` : '';
  const res = await fetch(`${await getBaseUrl()}/api/projects${query}`, { cache: 'no-store' });
  if (!res.ok) throw new Error(`Failed to load projects (${res.status})`);
  return (await res.json()) as Project[];
}
