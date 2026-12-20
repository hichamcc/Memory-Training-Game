import Link from 'next/link';

// The Linking Method shown on a real list: each word is joined to the next by
// one absurd picture. Same example as the Linking Method guide.
const CHAIN = [
  { word: 'apple', link: 'A giant apple squeezes behind the wheel of a tiny car…' },
  { word: 'car', link: '…which launches off a ramp and crashes into a cloud.' },
  { word: 'cloud', link: 'The cloud bursts, and an umbrella pops open to catch the rain.' },
  { word: 'umbrella' },
];

export default function StoryChain() {
  return (
    <figure className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
      <figcaption className="text-sm text-slate-500 mb-5">
        How you&apos;d memorize <span className="font-semibold text-slate-700">apple, car, cloud, umbrella</span>
      </figcaption>
      <ol>
        {CHAIN.map((step, index) => (
          <li key={step.word} className="relative pl-9">
            {/* Thread joining each word to the next */}
            {step.link && <span className="absolute left-[11px] top-7 bottom-0 w-px bg-slate-300" aria-hidden="true" />}
            <span
              className="absolute left-0 top-1 flex h-6 w-6 items-center justify-center rounded-full border border-slate-300 bg-white text-xs font-semibold text-slate-500 tabular-nums"
              aria-hidden="true"
            >
              {index + 1}
            </span>
            <p className="text-2xl font-bold tracking-tight text-slate-900">
              <span className="bg-amber-100 px-1 -mx-1 rounded-sm">{step.word}</span>
            </p>
            {step.link && <p className="py-3 pb-5 text-slate-600 italic leading-relaxed">{step.link}</p>}
          </li>
        ))}
      </ol>
      <p className="mt-6 border-t border-slate-100 pt-4 text-sm text-slate-600">
        Picture the story once and you can replay it in order.{' '}
        <Link href="/tactics/linking-method/practice" className="font-semibold text-blue-700 underline decoration-blue-200 underline-offset-4 hover:decoration-blue-700">
          Try it with 5 new words
        </Link>
      </p>
    </figure>
  );
}
