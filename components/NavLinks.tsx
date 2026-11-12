'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export interface NavLinkItem {
  href: string;
  label: string;
  /** Only active on an exact match (use for "/" and section index pages). */
  exact?: boolean;
}

interface NavLinksProps {
  links: NavLinkItem[];
  ariaLabel: string;
  variant?: 'header' | 'section';
}

const styles = {
  header: {
    list: 'flex flex-wrap gap-2 text-lg',
    base: 'rounded-md px-3 py-1 underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white',
    active: 'bg-white text-blue-800 font-semibold',
    idle: 'text-white hover:underline',
  },
  section: {
    list: 'flex flex-wrap gap-6 border-b border-gray-200',
    base: '-mb-px inline-block border-b-2 py-3 font-semibold focus-visible:outline-2 focus-visible:outline-blue-800',
    active: 'border-blue-800 text-blue-800',
    idle: 'border-transparent text-gray-600 hover:text-blue-800',
  },
} as const;

/**
 * Highlights the link for the current route with usePathname().
 * The Suspense fallback renders the same links without an active style while the path is resolved.
 */
export default function NavLinks(props: NavLinksProps) {
  return (
    <Suspense fallback={<LinkList {...props} pathname={null} />}>
      <ActiveLinkList {...props} />
    </Suspense>
  );
}

function ActiveLinkList(props: NavLinksProps) {
  const pathname = usePathname();
  return <LinkList {...props} pathname={pathname} />;
}

function LinkList({ links, ariaLabel, variant = 'header', pathname }: NavLinksProps & { pathname: string | null }) {
  const s = styles[variant];

  return (
    <nav aria-label={ariaLabel}>
      <ul className={s.list}>
        {links.map((link) => {
          const isActive =
            pathname !== null &&
            (link.exact ? pathname === link.href : pathname === link.href || pathname.startsWith(`${link.href}/`));

          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                className={`${s.base} ${isActive ? s.active : s.idle}`}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
