import Link from 'next/link';
import NavLinks, { type NavLinkItem } from './NavLinks';

const links: NavLinkItem[] = [
  { href: '/', label: 'Home', exact: true },
  { href: '/projects', label: 'Projects' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  return (
    <header className="bg-blue-800 text-white shadow-md">
      <div className="max-w-5xl mx-auto px-4 py-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/" className="font-heading text-2xl font-bold tracking-tight">
          Thubelihle Dlamini
        </Link>
        <NavLinks links={links} ariaLabel="Main navigation" />
      </div>
    </header>
  );
}
