// A shared daily result lives entirely in the URL (?d=2026-12-21&m=10110111&s=5)
// so the image and the result page need no database. Anything in a URL can be
// edited by hand, so every value is checked before it is drawn.

export interface SharedResult {
  dateKey: string;
  marks: boolean[];
  streak: number;
}

export type CardFormat = 'story' | 'og';

export const CARD_SIZES: Record<CardFormat, { width: number; height: number }> = {
  // Instagram / WhatsApp story
  story: { width: 1080, height: 1920 },
  // Link preview
  og: { width: 1200, height: 630 },
};

const MAX_WORDS = 20;
const MAX_STREAK = 9999;

export function toShareParams(result: SharedResult): string {
  const params = new URLSearchParams({
    d: result.dateKey,
    m: result.marks.map((mark) => (mark ? '1' : '0')).join(''),
    s: String(result.streak),
  });
  return params.toString();
}

type ParamSource = URLSearchParams | Record<string, string | string[] | undefined>;

function read(source: ParamSource, key: string): string | undefined {
  const value = source instanceof URLSearchParams ? source.get(key) : source[key];
  return (Array.isArray(value) ? value[0] : value) ?? undefined;
}

function isRealDate(dateKey: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateKey)) return false;
  const [y, m, d] = dateKey.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d;
}

// Returns null when the link is broken or edited into something we can't draw
export function parseShareParams(source: ParamSource): SharedResult | null {
  const dateKey = read(source, 'd') ?? '';
  const marks = read(source, 'm') ?? '';
  const streak = Number(read(source, 's') ?? '0');

  if (!isRealDate(dateKey)) return null;
  if (!/^[01]+$/.test(marks) || marks.length > MAX_WORDS) return null;
  if (!Number.isInteger(streak) || streak < 0 || streak > MAX_STREAK) return null;

  return { dateKey, marks: [...marks].map((c) => c === '1'), streak };
}

export function resultMessage(correct: number, total: number): string {
  if (correct === total) return 'Perfect recall!';
  if (correct >= total * 0.75) return 'Great memory!';
  if (correct >= total / 2) return 'Solid effort!';
  return 'Tomorrow is a new chance!';
}
