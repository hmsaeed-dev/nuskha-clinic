/**
 * EXAMPLE ONLY — this folder is private (prefixed with `_`) so Next.js does not
 * turn it into a route. Copy the `generateMetadata` function into a real dynamic
 * page, e.g. `app/blog/[slug]/page.tsx`.
 *
 * A page that uses `generateMetadata` must NOT also export a `metadata` object.
 */

import type { Metadata, ResolvingMetadata } from 'next';
import { notFound } from 'next/navigation';

// TODO: replace with your database / CMS / local data source.
type Post = {
  slug: string;
  title: string;
  description: string;
  updatedAt: Date;
};

async function getPostBySlug(slug: string): Promise<Post | null> {
  // Example: return db.post.findUnique({ where: { slug } })
  void slug;
  return null;
}

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const parentImages = (await parent).openGraph?.images;
  const inheritedImages = Array.isArray(parentImages)
    ? parentImages
    : parentImages
      ? [parentImages]
      : [];

  const canonicalPath = `/blog/${post.slug}`;

  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: canonicalPath },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.description,
      url: canonicalPath,
      publishedTime: post.updatedAt.toISOString(),
      // TODO: point to the real per-post image, or drop this to inherit the
      // generated app/opengraph-image.tsx card from the root segment.
      images: [`/images/${post.slug}.png`, ...inheritedImages],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
    },
  };
}
