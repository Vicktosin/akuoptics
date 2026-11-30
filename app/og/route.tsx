import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

/**
 * Social-sharing card (Open Graph / Twitter), 1200 x 630, in the hero's night
 * style: /og?title=...&eyebrow=...  Every page links its own card through
 * pageMetadata() in content/pages.ts.
 */

let logo: string | null = null;
let fonts: { name: string; data: Buffer; weight: 500 | 800; style: 'normal' }[] | null = null;
/** Hanken Grotesk (SIL Open Font License), the site's typeface, so cards match the headlines. */
async function brandFonts() {
  if (!fonts) {
    const dir = join(process.cwd(), 'app/og');
    fonts = [
      { name: 'Hanken Grotesk', data: await readFile(join(dir, 'hanken-grotesk-500.woff')), weight: 500, style: 'normal' },
      { name: 'Hanken Grotesk', data: await readFile(join(dir, 'hanken-grotesk-800.woff')), weight: 800, style: 'normal' },
    ];
  }
  return fonts;
}
async function logoDataUri() {
  if (!logo) {
    const svg = await readFile(join(process.cwd(), 'public/aku/aku-horizontal-reversed.svg'));
    logo = `data:image/svg+xml;base64,${svg.toString('base64')}`;
  }
  return logo;
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const title = (searchParams.get('title') || 'Your practice, minus the busywork.').slice(0, 110);
  const eyebrow = (searchParams.get('eyebrow') || 'Aku Optics').slice(0, 48);
  const size = title.length > 70 ? 58 : title.length > 45 ? 68 : 78;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          color: '#ffffff',
          fontFamily: 'Hanken Grotesk',
          fontWeight: 500,
          background:
            'radial-gradient(60% 70% at 12% 8%, rgba(31,99,224,0.55), transparent 70%), radial-gradient(50% 60% at 95% 95%, rgba(223,154,62,0.35), transparent 70%), linear-gradient(160deg, #071a36 0%, #040f24 60%, #030a19 100%)',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={await logoDataUri()} alt="" height={72} width={190} />
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', fontSize: 26, letterSpacing: 4, textTransform: 'uppercase', color: '#6fa8ff' }}>
            <div style={{ width: 40, height: 4, borderRadius: 4, marginRight: 18, background: 'linear-gradient(90deg, #df9a3e, #6fa8ff)' }} />
            {eyebrow}
          </div>
          <div style={{ marginTop: 22, fontSize: size, fontWeight: 800, lineHeight: 1.08, letterSpacing: -1.5, maxWidth: 1000 }}>{title}</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 26, color: '#b7c6dc' }}>
          <div>akuoptics.co.uk</div>
          <div style={{ display: 'flex', padding: '12px 26px', borderRadius: 16, background: 'linear-gradient(180deg, #edb462, #df9a3e)', color: '#061d3e', fontWeight: 800 }}>
            £249 a month · No contract
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: await brandFonts(),
      headers: { 'Cache-Control': 'public, max-age=86400, s-maxage=31536000, immutable' },
    },
  );
}
