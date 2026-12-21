import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import ShareCardImage from '@/components/ShareCardImage';
import { CARD_SIZES, CardFormat, parseShareParams } from '@/lib/shareCard';

// A daily result as a PNG: /daily/card?d=2026-12-21&m=10110111&s=5
// Default is a 1080×1920 story image; &f=og gives the 1200×630 link preview.

// Geist, the site's font. The built-in image font has no bold weight.
const FONT_DIR = join(process.cwd(), 'app/daily/card/fonts');
const fonts = Promise.all([
  readFile(join(FONT_DIR, 'Geist-Regular.ttf')),
  readFile(join(FONT_DIR, 'Geist-ExtraBold.ttf')),
]);

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const result = parseShareParams(params);
  if (!result) return new Response('Invalid result', { status: 400 });

  const format: CardFormat = params.get('f') === 'og' ? 'og' : 'story';
  const [regular, extraBold] = await fonts;
  return new ImageResponse(<ShareCardImage result={result} format={format} />, {
    ...CARD_SIZES[format],
    fonts: [
      { name: 'Geist', data: regular, weight: 400, style: 'normal' },
      { name: 'Geist', data: extraBold, weight: 800, style: 'normal' },
    ],
    // The same URL always draws the same image
    headers: { 'Cache-Control': 'public, max-age=31536000, immutable' },
  });
}
