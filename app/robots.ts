import type { MetadataRoute } from 'next';

/** /robots.txt: everything is open to search engines except the form endpoint. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/'] }],
    sitemap: 'https://akuoptics.co.uk/sitemap.xml',
    host: 'https://akuoptics.co.uk',
  };
}
