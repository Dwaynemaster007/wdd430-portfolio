import { NextResponse, type NextRequest } from 'next/server';
import { getProjects, type Project } from '@/lib/projects-db';

// GET /api/projects             → all projects
// GET /api/projects?type=school → only school projects
export async function GET(request: NextRequest): Promise<NextResponse<Project[]>> {
  const type = request.nextUrl.searchParams.get('type');
  return NextResponse.json(await getProjects(type));
}
