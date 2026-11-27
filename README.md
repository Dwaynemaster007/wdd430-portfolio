# WDD 430 Portfolio

My first Next.js application for WDD 430: Web Full-Stack Development. It's a simple portfolio site built with the App Router, TypeScript and Tailwind CSS.

**Live site:** https://wdd430-portfolio-mauve-omega.vercel.app/

## Pages and routes

| Route | File | Description |
| --- | --- | --- |
| `/` | `app/page.tsx` | Home page with a list of portfolio projects |
| `/about` | `app/about/page.tsx` | About page with skill cards |
| `/api/hello` | `app/api/hello/route.ts` | API route that returns a JSON greeting |
| `/projects` | `app/projects/page.tsx` | All projects from the database, with search and pagination (read-only) |
| `/projects/[id]` | `app/projects/[id]/page.tsx` | One project, with its own title and Open Graph tags from `generateMetadata()` |
| `/login` | `app/login/page.tsx` | Sign-in form for the site owner |
| `/dashboard` | `app/dashboard/page.tsx` | Signed-in overview with project counts |
| `/dashboard/projects` | `app/dashboard/projects/page.tsx` | Every project with Edit and Delete |
| `/dashboard/projects/new` | `app/dashboard/projects/new/page.tsx` | Form to add a project |
| `/dashboard/projects/[id]/edit` | `app/dashboard/projects/[id]/edit/page.tsx` | Form to edit a project |

Old links to `/projects/create` and `/projects/[id]/edit` redirect to the dashboard (see `next.config.ts`).

## Creating, editing and deleting projects (Week 04)

- **Server Actions** in `lib/actions.ts`: `createProject`, `updateProject` and `deleteProject`. Each one validates input with a Zod schema, writes to the Neon database inside `try/catch`, then calls `revalidatePath` and redirects back to the list. (Since Week 05 these pages live under `/dashboard`.)
- **Accessible form** (`components/ProjectForm.tsx`): every input has a `<label>`, and errors appear under the field they belong to. Each field links to its error message with `aria-describedby`, the message area is announced by screen readers (`aria-live="polite"`), and the submit button is disabled while saving (`useActionState`).
- **Error handling:** `app/projects/error.tsx` catches unexpected errors (for example, the database being unreachable) and offers "Try again"; `not-found.tsx` handles unknown project ids.
- **Database change:** run `db/migrations/2026-11-week04-year-completed.sql` once to add the `year_completed` column.

## Authentication (Week 05)

Only the site owner can add, edit or delete projects. Visitors can still browse everything.

- **Auth.js (NextAuth v5)** with a Credentials provider: `auth.config.ts` (shared settings and the `authorized` callback), `auth.ts` (checks the email and password with Zod, then `bcrypt.compare` against the stored hash) and `proxy.ts`.
- **Proxy instead of middleware:** Next.js 16 renamed `middleware.ts` to `proxy.ts`. It does the same job: visitors who aren't signed in are sent from `/dashboard/*` to `/login`, then back to the page they wanted after signing in.
- **Server-side checks:** every Server Action that changes data calls `requireOwnerSession()` first, so a request sent without a session is rejected even if someone bypasses the UI.
- **Owner-only model:** every account in the `users` table is an owner. There is no sign-up page.
- **Passwords:** only bcrypt hashes are stored (`db/migrations/2026-11-week05-users.sql`).

### Set up the owner account

1. Generate a secret: `npx auth secret` (writes `AUTH_SECRET` to `.env.local`). Add the same `AUTH_SECRET` in Vercel under Settings, Environment Variables, then redeploy.
2. Create your login: `node --env-file=.env.local scripts/create-owner.mjs`. It asks for your name, email and password, then saves the hash. Run it again to change the password.
3. Sign in at `/login`, or use the "Owner dashboard" link in the footer.

## Metadata (Week 05)

- `app/layout.tsx` sets a title template (`%s | Project Portfolio`), a default description and `metadataBase`, so each page only sets its own title.
- `app/favicon.ico`, `app/apple-icon.png` and `app/opengraph-image.png` are picked up by file name. The Open Graph image is the preview shown when a link is shared.
- `app/projects/[id]/page.tsx` uses `generateMetadata()` to build the title, description and Open Graph tags from the project in the database, with a "Project Not Found" title for unknown ids.
- Dashboard and login pages are marked `noindex`.

## Components

- `Header.tsx`: site name and navigation links (Next.js `Link`)
- `Footer.tsx`: copyright line with the current year
- `ProjectCard.tsx`: one project with a typed props interface; the link only renders when a URL is given
- `ProjectList.tsx`: maps an array of projects into `ProjectCard`s in a responsive grid
- `SkillCard.tsx` (custom): displays a skill category and its list of skills as tags
- `ProjectForm.tsx` (client): shared create / edit form with validation messages
- `ProjectActions.tsx` (client): `EditButton` and `DeleteButton` (asks for confirmation, then calls `deleteProject`); used only on dashboard pages
- `LoginForm.tsx` (client): email and password form using `useActionState`, with an announced error message
- `SignOutButton.tsx`: signs out with a Server Action

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.
