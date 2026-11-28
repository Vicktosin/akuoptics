import { notFound } from 'next/navigation';
import { ArticlePage } from '@/components/article';
import { guideList, pageInfo, pageMetadata } from '@/content/pages';

export const dynamicParams = false;
export const generateStaticParams = () => guideList.map(g => ({ slug: g.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return pageMetadata(`/guides/${(await params).slug}`);
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = guideList.find(g => g.slug === slug);
  if (!guide) notFound();
  return <ArticlePage article={guide} crumbs={pageInfo(`/guides/${slug}`).crumbs} />;
}
