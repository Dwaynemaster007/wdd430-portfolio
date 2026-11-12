import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Contact | Thubelihle Dlamini' };

export default function ContactPage() {
  return (
    <main className="max-w-5xl mx-auto w-full px-4 py-12">
      <h1 className="text-3xl font-bold mb-4">Contact</h1>
      <p className="text-lg text-gray-700 mb-6">
        I&apos;m always happy to talk about web development, data and finance projects.
      </p>
      <ul className="space-y-3 text-lg">
        <li>
          <span className="font-semibold">GitHub: </span>
          <a
            href="https://github.com/dwaynemaster007"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-800 underline-offset-4 hover:underline"
          >
            github.com/dwaynemaster007
          </a>
        </li>
        <li>
          <span className="font-semibold">LinkedIn: </span>
          <a
            href="https://www.linkedin.com/in/thubelihledlamini"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-800 underline-offset-4 hover:underline"
          >
            linkedin.com/in/thubelihledlamini
          </a>
        </li>
      </ul>
    </main>
  );
}
