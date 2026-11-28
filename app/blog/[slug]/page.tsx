import { notFound } from 'next/navigation';
import { ArticlePage } from '@/components/article';
import { pageInfo, pageMetadata, postList } from '@/content/pages';

export const dynamicParams = false;
export const generateStaticParams = () => postList.map(p => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return pageMetadata(`/blog/${(await params).slug}`);
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = postList.find(p => p.slug === slug);
  if (!post) notFound();
  return <ArticlePage article={post} crumbs={pageInfo(`/blog/${slug}`).crumbs} />;
}
