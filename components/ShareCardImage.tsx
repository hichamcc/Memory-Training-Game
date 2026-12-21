import BrandMark from '@/components/BrandMark';
import { getDailyNumber } from '@/lib/daily';
import { CardFormat, SharedResult, resultMessage } from '@/lib/shareCard';
import { SITE_NAME, SITE_URL } from '@/lib/site';

// The daily result drawn as an image by ImageResponse (app/daily/card).
// Inline styles only, and every element with several children needs
// display: flex: that's all ImageResponse understands.

const GREEN = '#10b981';
const RED = '#f87171';

export default function ShareCardImage({ result, format }: { result: SharedResult; format: CardFormat }) {
  const correct = result.marks.filter(Boolean).length;
  const total = result.marks.length;
  const daily = `Daily #${getDailyNumber(result.dateKey)}`;
  const host = new URL(SITE_URL).host;

  if (format === 'og') {
    return (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          padding: 72,
          gap: 64,
          background: '#f9fafb',
          color: '#0f172a',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <BrandMark size={64} />
            <div style={{ fontSize: 36, fontWeight: 800 }}>{SITE_NAME}</div>
          </div>
          <div style={{ marginTop: 48, fontSize: 32, fontWeight: 800, color: '#2563eb' }}>{daily}</div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 20, marginTop: 8 }}>
            <div style={{ fontSize: 140, fontWeight: 800, letterSpacing: -4, lineHeight: 1 }}>
              {`${correct}/${total}`}
            </div>
            <div style={{ fontSize: 36, color: '#475569', paddingBottom: 28 }}>words</div>
          </div>
          <div style={{ marginTop: 8, fontSize: 36, fontWeight: 800 }}>Can you beat it?</div>
        </div>
        <Squares marks={result.marks} size={64} perRow={4} />
      </div>
    );
  }

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '120px 80px',
        background: 'linear-gradient(160deg, #1d4ed8 0%, #2563eb 45%, #0d9488 100%)',
        color: 'white',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
        <BrandMark size={88} />
        <div style={{ fontSize: 52, fontWeight: 800, letterSpacing: -1 }}>{SITE_NAME}</div>
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          width: '100%',
          padding: '72px 56px',
          borderRadius: 56,
          background: 'white',
          color: '#0f172a',
          boxShadow: '0 30px 80px rgba(15, 23, 42, 0.25)',
        }}
      >
        <div style={{ fontSize: 40, fontWeight: 800, color: '#2563eb' }}>{daily}</div>
        <div style={{ marginTop: 16, fontSize: 200, fontWeight: 800, letterSpacing: -6, lineHeight: 1 }}>
          {`${correct}/${total}`}
        </div>
        <div style={{ marginTop: 16, fontSize: 40, color: '#475569' }}>words remembered</div>
        <div style={{ display: 'flex', marginTop: 56 }}>
          {/* One row for the usual 8 words; longer results wrap into rows of 10 */}
          <Squares marks={result.marks} size={total <= 8 ? 80 : 60} perRow={Math.min(total, total <= 8 ? 8 : 10)} />
        </div>
        <div style={{ marginTop: 56, fontSize: 52, fontWeight: 800 }}>{resultMessage(correct, total)}</div>
        {result.streak > 1 && (
          <div
            style={{
              marginTop: 32,
              padding: '14px 32px',
              borderRadius: 999,
              background: '#fef3c7',
              color: '#92400e',
              fontSize: 36,
              fontWeight: 800,
            }}
          >
            {`${result.streak}-day streak`}
          </div>
        )}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ fontSize: 60, fontWeight: 800 }}>Can you beat me?</div>
        <div style={{ marginTop: 20, fontSize: 36, opacity: 0.85 }}>{`Same words for everyone · ${host}/daily`}</div>
      </div>
    </div>
  );
}

function Squares({ marks, size, perRow }: { marks: boolean[]; size: number; perRow: number }) {
  const gap = Math.round(size * 0.18);
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap, width: perRow * size + (perRow - 1) * gap, justifyContent: 'center' }}>
      {marks.map((mark, i) => (
        <div key={i} style={{ width: size, height: size, borderRadius: size * 0.2, background: mark ? GREEN : RED }} />
      ))}
    </div>
  );
}
