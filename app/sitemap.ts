import type { MetadataRoute } from 'next';

/**
 * Canonical origin for this deployment.
 * TODO: if you use a different production domain, change this in one place.
 */
const BASE_URL = 'https://nuskha.hmsaeed.com';

/**
 * Static routes that always exist.
 * Add more entries here as the site grows (e.g. /features, /pricing, /contact).
 */
const STATIC_ROUTES: MetadataRoute.Sitemap = [
  {
    url: BASE_URL,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 1,
  },
];

/**
 * Dynamic routes.
 *
 * Replace this with a real data source, for example:
 *
 *   const posts = await db.post.findMany({ select: { slug: true, updatedAt: true } })
 *   return posts.map((post) => ({
 *     url: `${BASE_URL}/blog/${post.slug}`,
 *     lastModified: post.updatedAt,
 *     changeFrequency: 'monthly' as const,
 *     priority: 0.7,
 *   }))
 *
 * If you fetch from an external API, add `export const dynamic = 'force-dynamic'`
 * or an appropriate `revalidate` value so the sitemap stays fresh.
 */
async function getDynamicRoutes(): Promise<MetadataRoute.Sitemap> {
  // TODO: plug in your database / CMS / local data source here.
  return [];
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const dynamicRoutes = await getDynamicRoutes();

  return [...STATIC_ROUTES, ...dynamicRoutes];
}
