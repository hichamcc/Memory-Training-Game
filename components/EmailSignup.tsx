'use client';

import { useId, useState, useSyncExternalStore } from 'react';
import { usePathname } from 'next/navigation';

// Email signup form. New signups are posted to Slack by /api/subscribe.
// After signing up, the form shows a thank-you on this device instead.

const SUBSCRIBED_KEY = 'memory-game-subscribed';
const SUBSCRIBED_EVENT = 'memory-game-subscribed';

function readSubscribed(): boolean {
  try {
    return localStorage.getItem(SUBSCRIBED_KEY) === '1';
  } catch {
    return false;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(SUBSCRIBED_EVENT, onChange);
  window.addEventListener('storage', onChange);
  return () => {
    window.removeEventListener(SUBSCRIBED_EVENT, onChange);
    window.removeEventListener('storage', onChange);
  };
}

interface Props {
  // Where the form sits, shown in Slack (e.g. "daily-result", "blog-post")
  source: string;
  title?: string;
  text?: string;
  // "card" is a standalone box; "plain" sits inside another card
  variant?: 'card' | 'plain';
  // Match the surrounding page outline
  heading?: 'h2' | 'h3';
}

type Status = 'idle' | 'sending' | 'error';

export default function EmailSignup({
  source,
  title = 'Get better at remembering, one email a week',
  text = 'Short memory tips, new exam guides and the techniques champions use. Free. Unsubscribe any time.',
  variant = 'card',
  heading: Heading = 'h2',
}: Props) {
  const pathname = usePathname();
  const inputId = useId();
  // false on the server: render the form, then switch if already subscribed
  const subscribed = useSyncExternalStore(subscribe, readSubscribed, () => false);
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source, page: pathname, website }),
      });
      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || 'Could not sign you up. Please try again.');
      }
      try {
        localStorage.setItem(SUBSCRIBED_KEY, '1');
      } catch {
        // Storage blocked: the thank-you still shows until the page reloads
      }
      window.dispatchEvent(new Event(SUBSCRIBED_EVENT));
      setStatus('idle');
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Could not sign you up. Please try again.');
      setStatus('error');
    }
  };

  const box = variant === 'card' ? 'rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 text-left' : 'text-left';

  if (subscribed) {
    return (
      <div className={box} role="status">
        <p className="font-bold text-slate-900">✓ You&apos;re on the list</p>
        <p className="mt-1 text-sm text-slate-600">Thanks! Watch your inbox for the next tip.</p>
      </div>
    );
  }

  return (
    <div className={box}>
      <Heading className="text-lg font-bold text-slate-900">{title}</Heading>
      <p className="mt-1 mb-4 text-sm text-slate-600">{text}</p>
      <form onSubmit={submit} className="flex flex-col sm:flex-row gap-2">
        <label htmlFor={inputId} className="sr-only">
          Email address
        </label>
        <input
          id={inputId}
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === 'error') setStatus('idle');
          }}
          placeholder="you@example.com"
          aria-invalid={status === 'error'}
          aria-describedby={status === 'error' ? `${inputId}-error` : undefined}
          className="flex-1 min-w-0 min-h-[48px] rounded-xl border-2 border-slate-200 px-4 text-base text-slate-900 focus:border-blue-500 focus:outline-none"
        />
        {/* Honeypot: hidden from people, bots fill it in */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          className="hidden"
          aria-hidden="true"
        />
        <button
          type="submit"
          disabled={status === 'sending'}
          className="min-h-[48px] px-6 rounded-xl bg-slate-900 text-white font-bold hover:bg-slate-700 disabled:opacity-70 transition-colors whitespace-nowrap"
        >
          {status === 'sending' ? 'Signing up…' : 'Sign me up'}
        </button>
      </form>
      {status === 'error' && (
        <p id={`${inputId}-error`} role="alert" className="mt-2 text-sm text-red-600">
          {errorMessage}
        </p>
      )}
      <p className="mt-3 text-xs text-slate-500">We only use your email to send these. No spam.</p>
    </div>
  );
}
