import { NextResponse } from 'next/server';
import { getProjectById, type Project } from '@/lib/projects-db';

interface ApiError {
  error: string;
}

// GET /api/projects/:id
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse<Project | ApiError>> {
  const { id: idParam } = await params;
  const id = Number(idParam);

  if (!Number.isInteger(id) || id <= 0) {
    return NextResponse.json({ error: 'Project id must be a positive whole number' }, { status: 400 });
  }

  const project = await getProjectById(id);
  if (!project) {
    return NextResponse.json({ error: `Project ${id} not found` }, { status: 404 });
  }

  return NextResponse.json(project);
}
