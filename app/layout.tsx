import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

// next/font downloads the fonts at build time and serves them from this site (no layout shift, no extra request to Google).
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const poppins = Poppins({ subsets: ['latin'], weight: ['600', '700'], variable: '--font-poppins', display: 'swap' });

// Site-wide defaults. Pages set only their own title; the template adds " | Project Portfolio".
// favicon.ico, apple-icon.png and opengraph-image.png in this folder are picked up automatically.
export const metadata: Metadata = {
  title: {
    default: 'Thubelihle Dlamini | Project Portfolio',
    template: '%s | Project Portfolio',
  },
  description: 'A portfolio of web development, data and finance projects by Thubelihle Dlamini.',
  // Turns relative URLs (like the Open Graph image) into full links when the page is shared.
  metadataBase: new URL('https://wdd430-portfolio-mauve-omega.vercel.app'),
  openGraph: {
    siteName: 'Thubelihle Dlamini | Project Portfolio',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-gray-900 font-sans antialiased">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
