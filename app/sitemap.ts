import type { MetadataRoute } from 'next';
import { pageList } from '@/content/pages';

/** /sitemap.xml for search engines, built from the page registry. */
export default function sitemap(): MetadataRoute.Sitemap {
  return pageList.map(p => ({ url: `https://akuoptics.co.uk${p.path === '/' ? '' : p.path}` }));
}
