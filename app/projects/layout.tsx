import NavLinks, { type NavLinkItem } from '@/components/NavLinks';

// Section layout: wraps only /projects/* routes, inside the root layout's Header and Footer.
const sectionLinks: NavLinkItem[] = [
  { href: '/projects', label: 'All Projects', exact: true },
  { href: '/projects/school', label: 'School' },
  { href: '/projects/opensource', label: 'Open Source' },
];

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="max-w-5xl mx-auto w-full px-4 py-12">
      <div className="mb-8">
        <NavLinks links={sectionLinks} ariaLabel="Projects" variant="section" />
      </div>
      {children}
    </main>
  );
}
