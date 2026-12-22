import { NextResponse } from 'next/server';

// Email signups are posted to Slack. Set SLACK_SIGNUP_WEBHOOK_URL to send them
// to their own channel; otherwise they go to the feedback channel.

const MAX_EMAIL_LENGTH = 254;
const MAX_FIELD_LENGTH = 200;
// Deliberately loose: something@something.tld. The real check is the email you send.
const EMAIL_PATTERN = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/;

// Slack treats <, > and & as control characters (e.g. <!channel> pings everyone)
function escapeSlack(text: string) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export async function POST(request: Request) {
  const webhookUrl = process.env.SLACK_SIGNUP_WEBHOOK_URL || process.env.SLACK_WEBHOOK_URL;
  if (!webhookUrl) {
    console.error('SLACK_SIGNUP_WEBHOOK_URL / SLACK_WEBHOOK_URL is not configured');
    return NextResponse.json({ error: 'Signup is not configured' }, { status: 500 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  // Honeypot field: real users never see it, bots tend to fill it in
  if (typeof body.website === 'string' && body.website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  if (!email || email.length > MAX_EMAIL_LENGTH || !EMAIL_PATTERN.test(email)) {
    return NextResponse.json({ error: 'Please enter a valid email address' }, { status: 400 });
  }
  const source = typeof body.source === 'string' ? body.source.slice(0, MAX_FIELD_LENGTH) : '';
  const page = typeof body.page === 'string' ? body.page.slice(0, MAX_FIELD_LENGTH) : '';
  // Set by Vercel from the visitor's IP; absent when running locally
  const country = request.headers.get('x-vercel-ip-country') ?? '';

  const context = [
    `*Signed up from:* ${escapeSlack(source || 'unknown')}`,
    `*Page:* ${escapeSlack(page || 'unknown')}`,
    `*Country:* ${country ? escapeSlack(country) : '_unknown_'}`,
  ].join('  •  ');

  const slackResponse = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      text: `📬 New email signup: ${escapeSlack(email)}`,
      blocks: [
        { type: 'section', text: { type: 'mrkdwn', text: `📬 *New email signup:* ${escapeSlack(email)}` } },
        { type: 'context', elements: [{ type: 'mrkdwn', text: context }] },
      ],
    }),
  });

  if (!slackResponse.ok) {
    console.error('Slack webhook failed', slackResponse.status, await slackResponse.text());
    return NextResponse.json({ error: 'Could not sign you up. Please try again.' }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
