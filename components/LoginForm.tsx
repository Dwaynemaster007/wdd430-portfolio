'use client';

import { startTransition, useActionState, useEffect, useId, useRef, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import { authenticate } from '@/lib/actions';

const inputClass =
  'mt-1 block w-full rounded-md border border-gray-400 px-3 py-2 text-gray-900 focus:border-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-800/30 aria-[invalid=true]:border-red-700';

/** Keeps the post-login redirect on this site (a callbackUrl like "https://evil.example" is ignored). */
function safeRedirect(callbackUrl: string | null): string {
  if (!callbackUrl) return '/dashboard';
  try {
    const url = new URL(callbackUrl, 'http://placeholder.local');
    const isSameSite = url.origin === 'http://placeholder.local' || url.origin === window.location.origin;
    return isSameSite && url.pathname.startsWith('/dashboard') ? `${url.pathname}${url.search}` : '/dashboard';
  } catch {
    return '/dashboard';
  }
}

export default function LoginForm() {
  const searchParams = useSearchParams();
  const redirectTo = safeRedirect(searchParams.get('callbackUrl'));
  const [errorMessage, formAction, isPending] = useActionState(authenticate, undefined);

  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const passwordRef = useRef<HTMLInputElement>(null);

  // A plain <form action> is reset by React after every submit, which would also clear the email.
  // Submitting manually keeps the email, so after a mistake only the password needs retyping.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => formAction(formData));
  }

  // After a failed attempt: clear the password and put the cursor back in it.
  useEffect(() => {
    if (errorMessage && passwordRef.current) {
      passwordRef.current.value = '';
      passwordRef.current.focus();
    }
  }, [errorMessage]);

  return (
    <form action={formAction} onSubmit={handleSubmit} className="space-y-5" aria-describedby={id('error')}>
      <div>
        <label htmlFor={id('email')} className="block font-semibold">
          Email
        </label>
        <input
          id={id('email')}
          name="email"
          type="email"
          autoComplete="email"
          required
          aria-invalid={errorMessage ? true : undefined}
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor={id('password')} className="block font-semibold">
          Password
        </label>
        <input
          ref={passwordRef}
          id={id('password')}
          name="password"
          type="password"
          autoComplete="current-password"
          required
          minLength={6}
          aria-invalid={errorMessage ? true : undefined}
          className={inputClass}
        />
      </div>

      <input type="hidden" name="redirectTo" value={redirectTo} />

      {/* Always in the page, so screen readers announce the message when it appears. */}
      <div id={id('error')} aria-live="polite" aria-atomic="true">
        {errorMessage && (
          <p role="alert" className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-red-800">
            {errorMessage}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isPending}
        aria-disabled={isPending}
        className="w-full rounded-md bg-blue-800 px-5 py-2.5 font-semibold text-white hover:bg-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending ? 'Signing in…' : 'Sign in'}
      </button>
    </form>
  );
}
