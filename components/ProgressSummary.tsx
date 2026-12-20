'use client';

import Link from 'next/link';
import { tactics } from '@/lib/tactics';
import { useProgress } from '@/lib/useProgress';

/** One line for returning players: streak, games, techniques, and today's challenge. */
export default function ProgressSummary() {
  const progress = useProgress();
  if (!progress || progress.totalGames === 0) return null;

  const tacticsTried = Object.keys(progress.tactics).length;
  const daily = progress.dailyToday;

  return (
    <section
      aria-label="Your progress"
      className="mb-12 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl bg-slate-900 px-5 py-4 text-white animate-fade-up"
    >
      <p className="text-sm sm:text-base">
        <span className="font-semibold">Welcome back.</span>{' '}
        <span className="text-slate-300">
          {progress.streak > 0 ? (
            <>
              <span className="font-semibold text-white tabular-nums">{progress.streak}-day</span> streak
            </>
          ) : (
            'No streak yet'
          )}
          {' · '}
          <span className="font-semibold text-white tabular-nums">{progress.totalGames}</span>{' '}
          {progress.totalGames === 1 ? 'game' : 'games'}
          {' · '}
          <span className="font-semibold text-white tabular-nums">
            {tacticsTried} of {tactics.length}
          </span>{' '}
          techniques tried
        </span>
      </p>
      <Link
        href="/daily"
        className="inline-flex items-center justify-center min-h-[44px] shrink-0 rounded-lg bg-white px-4 text-sm font-semibold text-slate-900 hover:bg-slate-100 transition-colors"
      >
        {daily
          ? `Today: ${daily.marks.filter(Boolean).length}/${daily.marks.length} words, see result`
          : progress.streak > 0
            ? "Keep your streak: today's challenge"
            : "Today's challenge"}
      </Link>
    </section>
  );
}
