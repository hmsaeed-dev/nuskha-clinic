import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

const BASE_URL = SITE_URL;

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/admin/',
          '/admin',
          '/api/',
          '/private/',
          '/dashboard/',
        ],
      },
      // Keep well-behaved crawlers from hammering preview deployments if needed.
      // TODO: remove this block if previews should be indexed.
      // {
      //   userAgent: ['Googlebot', 'Bingbot'],
      //   allow: '/',
      //   disallow: '/preview/',
      // },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  };
}
