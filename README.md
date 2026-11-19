# WDD 430 Portfolio

My first Next.js application for WDD 430: Web Full-Stack Development. It's a simple portfolio site built with the App Router, TypeScript and Tailwind CSS.

**Live site:** https://wdd430-portfolio-mauve-omega.vercel.app/

## Pages and routes

| Route | File | Description |
| --- | --- | --- |
| `/` | `app/page.tsx` | Home page with a list of portfolio projects |
| `/about` | `app/about/page.tsx` | About page with skill cards |
| `/api/hello` | `app/api/hello/route.ts` | API route that returns a JSON greeting |
| `/projects` | `app/projects/page.tsx` | All projects from the database, with search, pagination, and Edit / Delete on each card |
| `/projects/create` | `app/projects/create/page.tsx` | Form to add a project |
| `/projects/[id]/edit` | `app/projects/[id]/edit/page.tsx` | Form to edit a project (shows a "Project not found" page for unknown ids) |

## Creating, editing and deleting projects (Week 04)

- **Server Actions** in `lib/actions.ts`: `createProject`, `updateProject` and `deleteProject`. Each one validates input with a Zod schema, writes to the Neon database inside `try/catch`, then calls `revalidatePath('/projects')` and redirects back to the list.
- **Accessible form** (`components/ProjectForm.tsx`): every input has a `<label>`, and errors appear under the field they belong to. Each field links to its error message with `aria-describedby`, the message area is announced by screen readers (`aria-live="polite"`), and the submit button is disabled while saving (`useActionState`).
- **Error handling:** `app/projects/error.tsx` catches unexpected errors (for example, the database being unreachable) and offers "Try again"; `not-found.tsx` handles unknown project ids.
- **Database change:** run `db/migrations/2026-11-week04-year-completed.sql` once to add the `year_completed` column.

## Components

- `Header.tsx`: site name and navigation links (Next.js `Link`)
- `Footer.tsx`: copyright line with the current year
- `ProjectCard.tsx`: one project with a typed props interface; the link only renders when a URL is given
- `ProjectList.tsx`: maps an array of projects into `ProjectCard`s in a responsive grid
- `SkillCard.tsx` (custom): displays a skill category and its list of skills as tags
- `ProjectForm.tsx` (client): shared create / edit form with validation messages
- `DeleteProjectButton.tsx` (client): asks for confirmation, then calls the `deleteProject` Server Action

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.
