'use client';

import Link from 'next/link';
import { LEARNING_PATH, FIRST_TACTIC_ID, getTacticById } from '@/lib/tactics';
import { useProgress } from '@/lib/useProgress';

/** All techniques as one numbered list, in the order we suggest learning them. */
export default function LearningPath() {
  const progress = useProgress();
  // Only point newcomers at the first tactic; returning players pick their own
  const isNewPlayer = progress !== null && Object.keys(progress.tactics).length === 0;
  const order = LEARNING_PATH.flatMap((step) => step.ids);

  return (
    <div className="space-y-10">
      {LEARNING_PATH.map((step) => (
        <section key={step.level} aria-labelledby={`path-${step.level}`}>
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b-2 border-slate-900 pb-2">
            <h3 id={`path-${step.level}`} className="text-lg font-bold text-slate-900">
              {step.title}
            </h3>
            <p className="text-sm text-slate-500">
              {step.level} · {step.subtitle.charAt(0).toLowerCase() + step.subtitle.slice(1)}
            </p>
          </div>
          <ul>
            {step.ids.map((id) => {
              const tactic = getTacticById(id);
              if (!tactic) return null;
              const best = progress?.tactics[id];
              const recommended = isNewPlayer && id === FIRST_TACTIC_ID;
              return (
                <li key={id} className="border-b border-slate-200">
                  <Link
                    href={`/tactics/${id}`}
                    className="group grid grid-cols-[2.25rem_1fr_auto] sm:grid-cols-[3rem_1fr_14rem_7rem] items-baseline gap-x-3 py-4 sm:py-5 -mx-3 px-3 rounded-lg hover:bg-white transition-colors"
                  >
                    <span className="font-mono text-sm text-slate-400 tabular-nums">{String(order.indexOf(id) + 1).padStart(2, '0')}</span>
                    <span>
                      <span className="block font-semibold text-slate-900 group-hover:text-blue-700 transition-colors">
                        {tactic.name}
                        {recommended && (
                          <span className="ml-2 align-middle rounded bg-amber-100 px-1.5 py-0.5 text-xs font-semibold text-amber-800">
                            Start here
                          </span>
                        )}
                      </span>
                      <span className="block text-sm text-slate-600 mt-0.5">{tactic.shortDescription}</span>
                    </span>
                    <span className="hidden sm:block text-sm text-slate-500">
                      {tactic.bestFor.split(',').slice(0, 2).join(',')}
                    </span>
                    <span className="text-sm text-right whitespace-nowrap">
                      {best ? (
                        <span className="text-slate-500">
                          Best <span className="font-semibold text-slate-900 tabular-nums">{best.bestScore}</span>
                        </span>
                      ) : (
                        <span className="font-semibold text-blue-700 group-hover:underline underline-offset-4">Learn</span>
                      )}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
