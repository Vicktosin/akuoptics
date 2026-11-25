import type { Metadata, Viewport } from 'next';
import { Hanken_Grotesk, IBM_Plex_Mono } from 'next/font/google';
import { Footer } from '@/components/footer';
import { MobileDock } from '@/components/mobile-dock';
import { MotionProvider } from '@/components/motion';
import { RevealOnScroll } from '@/components/reveal-on-scroll';
import './globals.css';

// The hero's typefaces, now used across the whole site: Hanken Grotesk for
// everything, IBM Plex Mono for labels, figures and the app screens.
const hanken = Hanken_Grotesk({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'], variable: '--font-hanken', display: 'swap' });
const plex = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-plex', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL('https://akuoptics.co.uk'),
  title: {
    default: 'AI Practice Management Software for Opticians | Aku Optics',
    template: '%s | Aku Optics',
  },
  description:
    'AI-native practice management for UK independent opticians: diary, clinical records, dispensing, till and recalls worked every day. £249 a month, no contract.',
  applicationName: 'Aku Optics',
  // Defaults for any page without its own (registered pages set these via pageMetadata).
  openGraph: { type: 'website', siteName: 'Aku Optics', locale: 'en_GB', images: [{ url: '/og', width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image', images: ['/og'] },
  icons: {
    icon: [
      { url: '/aku/aku-icon-colour.svg', type: 'image/svg+xml' },
      { url: '/favicon.png', sizes: '96x96', type: 'image/png' },
    ],
    apple: [{ url: '/icons/apple-touch-icon.png', sizes: '180x180' }],
  },
  formatDetection: { telephone: false, email: false, address: false },
};

/** Phone browser bar colour, matched to the light and dark themes. */
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#040f24' },
  ],
};

// Runs before first paint: a saved choice wins, otherwise follow the OS setting.
const themeScript = `try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='light'}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${hanken.variable} ${plex.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only z-50 rounded-lg bg-navy px-4 py-3 font-bold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <MotionProvider className="overflow-x-clip bg-page font-sans text-ink selection:bg-[#DF9A3E]/40">
          <RevealOnScroll />
          {children}
          <Footer />
          <MobileDock />
        </MotionProvider>
      </body>
    </html>
  );
}
