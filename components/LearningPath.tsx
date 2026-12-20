'use client';

import Link from 'next/link';
import { LEARNING_PATH, FIRST_TACTIC_ID, getTacticById } from '@/lib/tactics';
import { useProgress } from '@/lib/useProgress';

// What each technique does, shown on a real example: the thing to remember,
// and the picture it becomes. Taken from each technique's guide.
const SPECIMENS: Record<string, { remember: string; picture: string }> = {
  'linking-method': { remember: 'apple, car, cloud', picture: 'A giant apple drives a tiny car into a cloud' },
  'peg-system': { remember: '#1 milk', picture: 'Milk poured all over a bun (1 = bun)' },
  chunking: { remember: '149217761945', picture: '1492 · 1776 · 1945: three famous years' },
  'memory-palace': { remember: 'milk, eggs, bread', picture: 'Milk pours through your mail slot, eggs crack on the couch…' },
  'face-name': { remember: 'Sophia', picture: '“Sofa”: she balances a sofa on her head' },
  'major-system': { remember: '32', picture: 'M + N = moon' },
  'pao-system': { remember: '12 34 56', picture: 'Einstein juggling a banana' },
  'dominic-system': { remember: '15', picture: 'A + E = Albert Einstein at a chalkboard' },
};

const GRID_COLUMNS: Record<number, string> = {
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-2 xl:grid-cols-3',
};

/** All techniques in the order we suggest learning them, in three stages. */
export default function LearningPath() {
  const progress = useProgress();
  // Only point newcomers at the first tactic; returning players pick their own
  const isNewPlayer = progress !== null && Object.keys(progress.tactics).length === 0;
  const order = LEARNING_PATH.flatMap((step) => step.ids);

  return (
    <ol className="space-y-12 lg:space-y-14">
      {LEARNING_PATH.map((step, stepIndex) => {
        const tried = step.ids.filter((id) => progress?.tactics[id]).length;
        return (
          <li key={step.level} className="grid lg:grid-cols-[13rem_1fr] gap-5 lg:gap-10">
            {/* Stage rail */}
            <div className="lg:border-t-2 lg:border-slate-900 lg:pt-4">
              <p className="text-sm font-semibold text-blue-700">
                Stage {stepIndex + 1} · {step.level}
              </p>
              <h3 className="text-xl font-bold text-slate-900 mt-1">{step.title}</h3>
              <p className="text-sm text-slate-600 mt-1">{step.subtitle}</p>
              {tried > 0 && (
                <p className="mt-3 text-sm text-slate-500">
                  <span className="font-semibold text-slate-900 tabular-nums">
                    {tried} of {step.ids.length}
                  </span>{' '}
                  tried
                </p>
              )}
            </div>

            <ul className={`grid grid-cols-1 gap-4 ${GRID_COLUMNS[step.ids.length] ?? GRID_COLUMNS[3]}`}>
              {step.ids.map((id) => {
                const tactic = getTacticById(id);
                if (!tactic) return null;
                const specimen = SPECIMENS[id];
                const best = progress?.tactics[id];
                const recommended = isNewPlayer && id === FIRST_TACTIC_ID;
                return (
                  <li
                    key={id}
                    className={`group relative flex flex-col rounded-2xl border bg-white p-5 transition-shadow hover:shadow-md ${
                      recommended ? 'border-blue-400 ring-4 ring-blue-50' : 'border-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <span className="font-mono text-sm text-slate-400 tabular-nums">
                        {String(order.indexOf(id) + 1).padStart(2, '0')}
                      </span>
                      {recommended && (
                        <span className="rounded bg-blue-600 px-2 py-0.5 text-xs font-semibold text-white">Start here</span>
                      )}
                      {best && (
                        <span className="text-xs text-slate-500">
                          Best <span className="font-semibold text-slate-900 tabular-nums">{best.bestScore}</span>
                        </span>
                      )}
                    </div>

                    <h4 className="text-lg font-bold text-slate-900">
                      {/* The whole card opens the guide; the Play link sits above this layer */}
                      <Link
                        href={`/tactics/${id}`}
                        className="after:absolute after:inset-0 after:rounded-2xl group-hover:text-blue-700 transition-colors"
                      >
                        {tactic.name}
                      </Link>
                    </h4>
                    <p className="text-sm text-slate-500 mt-0.5 mb-4">For {tactic.bestFor.split(',')[0].toLowerCase()}</p>

                    {specimen && (
                      <div className="mt-auto mb-4 rounded-xl bg-slate-50 p-4">
                        <p className="flex items-baseline gap-2 text-sm">
                          <span className="text-slate-500">Remember</span>
                          <span className="font-mono font-semibold text-slate-900">{specimen.remember}</span>
                        </p>
                        <p className="mt-2 flex gap-2 text-[15px] leading-snug text-slate-800">
                          <span className="text-blue-600" aria-hidden="true">→</span>
                          <span>
                            <span className="sr-only">Picture: </span>
                            {specimen.picture}
                          </span>
                        </p>
                      </div>
                    )}

                    <div className="flex items-center justify-between gap-3 pt-1 text-sm font-semibold">
                      <span className="text-slate-700 group-hover:text-blue-700 transition-colors" aria-hidden="true">
                        Read the guide →
                      </span>
                      <Link
                        href={`/tactics/${id}/practice`}
                        className="relative z-10 inline-flex items-center min-h-[40px] rounded-lg border border-slate-300 px-3.5 text-slate-900 hover:border-slate-900 transition-colors"
                        aria-label={`Play the ${tactic.name} game`}
                      >
                        Play
                      </Link>
                    </div>
                  </li>
                );
              })}
            </ul>
          </li>
        );
      })}
    </ol>
  );
}
