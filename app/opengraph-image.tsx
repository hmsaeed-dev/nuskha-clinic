import { ImageResponse } from 'next/og';
import { AUTHOR, SITE_URL } from '@/lib/site';

/**
 * Branded Open Graph card generated for the whole site.
 * Next.js emits <meta property="og:image" ... /> automatically from this file.
 */
export const alt = 'Nuskha — Offline Homeopathic Clinic Software for Windows';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

const DOMAIN = new URL(SITE_URL).host;

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#05201c',
          color: '#ffffff',
          padding: '72px 80px',
        }}
      >
        {/* Top: wordmark + accent rule */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'flex',
              fontSize: 44,
              fontWeight: 700,
              letterSpacing: '-1px',
            }}
          >
            Nuskha<span style={{ color: '#b9481f' }}>.</span>
          </div>
          <div
            style={{
              display: 'flex',
              width: 96,
              height: 6,
              marginTop: 18,
              background: '#b9481f',
            }}
          />
        </div>

        {/* Middle: primary message */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'flex',
              fontSize: 68,
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: '-1.5px',
              maxWidth: 960,
            }}
          >
            Built for your clinic. Not generic hospitals.
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: 30,
              color: '#b2d3cb',
              marginTop: 28,
              maxWidth: 900,
            }}
          >
            Keyboard-driven OPD, instant patient recall, local SQL records — zero internet.
          </div>
        </div>

        {/* Bottom: domain badge */}
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div
            style={{
              display: 'flex',
              padding: '14px 28px',
              borderRadius: 999,
              background: '#044a42',
              color: '#ffffff',
              fontSize: 26,
              fontWeight: 600,
            }}
          >
            {DOMAIN}
          </div>
          <div
            style={{
              display: 'flex',
              marginLeft: 20,
              fontSize: 20,
              color: '#b2d3cb',
            }}
          >
            Built by {AUTHOR.name} · {new URL(AUTHOR.url).host}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
