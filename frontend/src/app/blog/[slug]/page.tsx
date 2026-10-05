import React from 'react';
import { BlogPostReader } from '@/components/blog/BlogPostReader';

/**
 * Pre-render known blog slugs for Next.js static HTML export (output: 'export').
 */
export async function generateStaticParams(): Promise<{ slug: string }[]> {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://studio.oafn.bio/api/v1';
    const res = await fetch(`${apiUrl}/blog/posts`, { next: { revalidate: 3600 } });
    if (res.ok) {
      const json = await res.json();
      if (Array.isArray(json.data) && json.data.length > 0) {
        return json.data.map((post: { slug: string }) => ({ slug: post.slug }));
      }
    }
  } catch {
    // Fallback if backend API is not running during local static export
  }

  return [
    { slug: 'scaling-distributed-workflows-2026' },
    { slug: 'building-event-driven-systems-laravel' },
    { slug: 'enterprise-systems-architecture-guide' },
  ];
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  return <BlogPostReader slug={resolvedParams.slug} />;
}
