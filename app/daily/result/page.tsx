import type { Metadata } from 'next';
import Link from 'next/link';
import { getDailyNumber } from '@/lib/daily';
import { CARD_SIZES, parseShareParams, toShareParams } from '@/lib/shareCard';
import { SITE_NAME } from '@/lib/site';

// Where a shared result link lands. Its preview on WhatsApp, X, etc. is the
// result card, and the page invites the visitor to play today's challenge.

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const result = parseShareParams(await searchParams);
  const base: Metadata = { robots: { index: false, follow: true }, alternates: { canonical: '/daily' } };
  if (!result) return { ...base, title: 'Daily Memory Challenge' };

  const correct = result.marks.filter(Boolean).length;
  const title = `${correct}/${result.marks.length} on Daily #${getDailyNumber(result.dateKey)}. Can you beat it?`;
  const description = 'Memorize 8 words in 24 seconds. Everyone gets the same words each day. Free, no sign-up.';
  const image = {
    url: `/daily/card?${toShareParams(result)}&f=og`,
    ...CARD_SIZES.og,
    alt: `${correct} of ${result.marks.length} words remembered`,
  };
  return {
    ...base,
    title,
    description,
    openGraph: { title, description, siteName: SITE_NAME, images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
  };
}

export default async function SharedResultPage({ searchParams }: Props) {
  const result = parseShareParams(await searchParams);
  const correct = result?.marks.filter(Boolean).length ?? 0;

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:py-12">
      <div className="rounded-3xl bg-white border border-slate-200 shadow-sm p-6 sm:p-10 text-center">
        {result ? (
          <>
            <p className="text-sm font-semibold text-blue-600 mb-2">Daily #{getDailyNumber(result.dateKey)}</p>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-6">
              A friend remembered {correct} of {result.marks.length} words
            </h1>
            <div className="flex flex-wrap justify-center gap-1.5 mb-8" aria-hidden="true">
              {result.marks.map((mark, i) => (
                <span key={i} className={`h-8 w-8 sm:h-10 sm:w-10 rounded-lg ${mark ? 'bg-emerald-500' : 'bg-red-400'}`} />
              ))}
            </div>
          </>
        ) : (
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-6">
            The daily memory challenge
          </h1>
        )}
        <p className="text-slate-600 mb-8 max-w-md mx-auto">
          Memorize 8 words, shown one at a time, then type them back in order. Everyone gets the same words
          each day. It takes about 2 minutes.
        </p>
        <Link
          href="/daily"
          className="inline-flex items-center justify-center min-h-[52px] w-full sm:w-auto px-10 rounded-xl bg-blue-600 text-white font-bold text-lg hover:bg-blue-700 transition-colors"
        >
          Play today&apos;s challenge
        </Link>
        <p className="mt-6 text-sm text-slate-500">
          New to memory techniques?{' '}
          <Link href="/" className="font-semibold text-blue-600 hover:underline">
            Learn how champions do it
          </Link>
        </p>
      </div>
    </div>
  );
}
