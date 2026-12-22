import type { Metadata } from 'next';
import Link from 'next/link';
import LearningPath from '@/components/LearningPath';
import ProgressSummary from '@/components/ProgressSummary';
import StoryChain from '@/components/StoryChain';
import EmailSignup from '@/components/EmailSignup';
import { FIRST_TACTIC_ID } from '@/lib/tactics';
import { formatPostDate, getAllPosts } from '@/lib/blog';
import { AUTHOR, SITE_ALTERNATE_NAMES, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

const faqs = [
  {
    question: 'What is Memory Champions?',
    answer:
      'Memory Champions is a free website that teaches the memory techniques used in memory competitions, such as the memory palace, the Major System and the PAO system, and lets you practice each one with a short game.',
  },
  {
    question: 'Is Memory Champions free?',
    answer: 'Yes. Every guide and practice game is free, with no account needed. Your scores are saved in your browser.',
  },
  {
    question: 'Where should I start?',
    answer:
      'Start with the Linking Method. It is the easiest technique to learn and the base for the others. Then try the daily challenge to build a habit.',
  },
];

// Tells search engines the site's name (shown above results) and who runs it
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: SITE_NAME,
      alternateName: SITE_ALTERNATE_NAMES,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      inLanguage: 'en',
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/icon`,
      founder: { '@type': 'Person', name: AUTHOR.name, url: AUTHOR.url },
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    },
  ],
};

export default function Home() {
  const latestPosts = getAllPosts().slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl px-4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      {/* Hero */}
      <section className="grid lg:grid-cols-[1.15fr_1fr] gap-10 lg:gap-16 items-center pt-10 pb-14 sm:pt-16 sm:pb-20">
        <div>
          <p className="text-sm font-semibold text-slate-500 mb-4">Free memory training · 8 techniques</p>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.05] mb-6">
            Train your memory like a champion.
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-xl mb-8">
            Top memory athletes can memorize a shuffled deck of cards in under 20 seconds. They weren&apos;t born
            with it: they use a few techniques anyone can learn. Read one in two minutes, then practice it with a
            short game.
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <Link
              href={`/tactics/${FIRST_TACTIC_ID}`}
              className="inline-flex items-center justify-center min-h-[52px] px-6 whitespace-nowrap rounded-xl bg-blue-600 text-white font-semibold text-lg hover:bg-blue-700 transition-colors"
            >
              Start with the Linking Method
            </Link>
            <Link
              href="/daily"
              className="inline-flex items-center justify-center sm:justify-start min-h-[44px] whitespace-nowrap font-semibold text-slate-700 underline decoration-slate-300 underline-offset-4 hover:decoration-slate-700"
            >
              or take today&apos;s 2-minute challenge
            </Link>
          </div>
        </div>
        <StoryChain />
      </section>

      <ProgressSummary />

      {/* The research behind it */}
      <section aria-label="Does it work?" className="border-y border-slate-200 py-8 sm:py-10 mb-16 sm:mb-20">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-10">
          <p className="text-6xl sm:text-7xl font-extrabold tracking-tight text-blue-600 tabular-nums shrink-0">2×</p>
          <p className="text-lg text-slate-700 leading-relaxed max-w-3xl">
            In a 2017 study published in <em>Neuron</em>, people with no training practised the memory palace for
            about 30 minutes a day. After six weeks, they remembered more than twice as many words.{' '}
            <Link
              href="/blog/why-memory-champions-think-in-pictures"
              className="font-semibold text-slate-900 underline decoration-slate-300 underline-offset-4 hover:decoration-slate-900"
            >
              What the research says
            </Link>
          </p>
        </div>
      </section>

      {/* Techniques */}
      <section aria-labelledby="techniques">
        <div className="mb-8 max-w-2xl">
          <h2 id="techniques" className="text-3xl font-extrabold tracking-tight text-slate-900 mb-2">
            The techniques
          </h2>
          <p className="text-slate-600">
            In the order we&apos;d learn them. Each has a short guide with examples and a practice game.{' '}
            <Link href="/games" className="font-semibold text-blue-700 hover:underline underline-offset-4">
              Jump straight to the games
            </Link>
          </p>
        </div>
        <LearningPath />
      </section>

      {latestPosts.length > 0 && (
        <section aria-labelledby="from-the-blog" className="mt-20">
          <div className="flex items-baseline justify-between gap-4 mb-2">
            <h2 id="from-the-blog" className="text-3xl font-extrabold tracking-tight text-slate-900">
              Guides
            </h2>
            <Link href="/blog" className="text-sm font-semibold text-blue-700 hover:underline underline-offset-4 whitespace-nowrap">
              All articles
            </Link>
          </div>
          <ul>
            {latestPosts.map((post) => (
              <li key={post.slug} className="border-b border-slate-200">
                <Link href={`/blog/${post.slug}`} className="group block py-5">
                  <span className="block text-lg font-semibold text-slate-900 group-hover:text-blue-700 transition-colors">
                    {post.title}
                  </span>
                  <span className="block text-slate-600 mt-1 max-w-3xl">{post.description}</span>
                  <span className="block text-sm text-slate-400 mt-2">
                    <time dateTime={post.date}>{formatPostDate(post.date)}</time> · {post.readingMinutes} min read
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 max-w-2xl">
            <EmailSignup source="home" heading="h3" />
          </div>
        </section>
      )}

      <section aria-labelledby="about" className="mt-20 grid md:grid-cols-[1fr_2fr] gap-6 md:gap-16">
        <h2 id="about" className="text-3xl font-extrabold tracking-tight text-slate-900">
          About Memory Champions
        </h2>
        <dl className="space-y-6">
          {faqs.map((faq) => (
            <div key={faq.question}>
              <dt className="font-semibold text-slate-900 mb-1.5">{faq.question}</dt>
              <dd className="text-slate-600 leading-relaxed">{faq.answer}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
