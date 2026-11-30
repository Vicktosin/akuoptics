import type { MetadataRoute } from 'next';

/** Web app manifest: name, colours and icons used when the site is added to a phone's home screen. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Aku Optics',
    short_name: 'Aku Optics',
    description: 'AI-native practice management for UK independent opticians.',
    start_url: '/',
    display: 'browser',
    background_color: '#ffffff',
    theme_color: '#061d3e',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
