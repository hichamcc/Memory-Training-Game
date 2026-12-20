'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import BrandMark from './BrandMark';
import { OPEN_FEEDBACK_EVENT } from './FeedbackButton';
import { useProgress } from '@/lib/useProgress';

const NAV = [
  { href: '/', label: 'Techniques', match: (path: string) => path === '/' || (path.startsWith('/tactics') && !path.endsWith('/practice')) },
  { href: '/games', label: 'Games', match: (path: string) => path === '/games' || path.endsWith('/practice') },
  { href: '/blog', label: 'Blog', match: (path: string) => path.startsWith('/blog') },
];

const LANGUAGES_URL = 'https://thinkspeak.vercel.app/';

const openFeedback = () => window.dispatchEvent(new Event(OPEN_FEEDBACK_EVENT));

/** The daily challenge button: shows the streak, or that today is done. */
function DailyButton({ compact = false }: { compact?: boolean }) {
  const progress = useProgress();
  const done = progress?.dailyToday;
  const streak = progress?.streak ?? 0;

  if (done) {
    return (
      <Link
        href="/daily"
        className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-lg border border-emerald-200 bg-emerald-50 text-sm font-semibold text-emerald-800 hover:border-emerald-300 transition-colors"
      >
        <span aria-hidden="true">✓</span>
        {compact ? 'Daily' : 'Today done'}
      </Link>
    );
  }
  return (
    <Link
      href="/daily"
      className="inline-flex items-center gap-2 min-h-[40px] px-3.5 rounded-lg bg-blue-600 text-sm font-semibold text-white hover:bg-blue-700 transition-colors"
    >
      {compact ? 'Daily' : 'Daily challenge'}
      {streak > 0 && (
        <span className="inline-flex items-center whitespace-nowrap rounded bg-white/20 px-1.5 py-0.5 text-xs tabular-nums" title={`${streak}-day streak`}>
          <span aria-hidden="true">🔥</span>
          {streak}
          <span className="sr-only">-day streak</span>
        </span>
      )}
    </Link>
  );
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);

  // Close the phone menu on Escape or a tap outside it
  useEffect(() => {
    if (!menuOpen) return;
    menu.current?.querySelector<HTMLElement>('a, button')?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!menu.current?.contains(target) && !menuButton.current?.contains(target)) setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 h-16 flex items-center gap-8">
        <Link href="/" className="flex shrink-0 items-center gap-2.5 min-h-[44px]" onClick={closeMenu}>
          <BrandMark size={32} />
          <span className="whitespace-nowrap font-bold tracking-tight text-slate-900">Memory Champions</span>
        </Link>

        {/* Desktop */}
        <nav aria-label="Main" className="hidden md:flex h-full items-stretch gap-1 text-sm font-semibold">
          {NAV.map((item) => {
            const active = item.match(pathname);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`relative flex items-center px-3 transition-colors ${
                  active ? 'text-slate-900' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {item.label}
                {active && <span className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-slate-900" aria-hidden="true" />}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto hidden md:flex items-center gap-1 text-sm font-semibold">
          <a
            href={LANGUAGES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:inline-flex items-center gap-1 min-h-[40px] px-3 rounded-lg text-slate-500 hover:text-slate-900 transition-colors"
          >
            Learn languages
            <span aria-hidden="true" className="text-xs">↗</span>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <button
            type="button"
            onClick={openFeedback}
            className="inline-flex items-center min-h-[40px] px-3 rounded-lg text-slate-500 hover:text-slate-900 transition-colors"
          >
            Feedback
          </button>
          <span className="mx-2 h-6 w-px bg-slate-200" aria-hidden="true" />
          <DailyButton />
        </div>

        {/* Phone */}
        <div className="ml-auto flex md:hidden items-center gap-1">
          <DailyButton compact />
          <button
            ref={menuButton}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="flex h-11 w-11 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="site-menu" ref={menu} className="md:hidden border-t border-slate-200 bg-white shadow-lg animate-fade-up">
          <nav aria-label="Main" className="mx-auto max-w-6xl px-4 py-3">
            <ul className="space-y-1">
              {NAV.map((item) => {
                const active = item.match(pathname);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={closeMenu}
                      aria-current={active ? 'page' : undefined}
                      className={`flex items-center min-h-[48px] px-3 rounded-lg text-base font-semibold ${
                        active ? 'bg-slate-100 text-slate-900' : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
              <li>
                <Link
                  href="/daily"
                  onClick={closeMenu}
                  aria-current={pathname === '/daily' ? 'page' : undefined}
                  className={`flex items-center min-h-[48px] px-3 rounded-lg text-base font-semibold ${
                    pathname === '/daily' ? 'bg-slate-100 text-slate-900' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  Daily challenge
                </Link>
              </li>
            </ul>
            <div className="mt-2 border-t border-slate-100 pt-2 flex flex-col">
              <a
                href={LANGUAGES_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="flex items-center gap-1 min-h-[48px] px-3 rounded-lg text-slate-600 hover:bg-slate-50"
              >
                Learn languages <span aria-hidden="true" className="text-xs">↗</span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  closeMenu();
                  openFeedback();
                }}
                className="flex items-center min-h-[48px] px-3 rounded-lg text-left text-slate-600 hover:bg-slate-50"
              >
                Send feedback
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
