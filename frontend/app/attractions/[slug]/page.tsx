// app/attractions/[slug]/page.tsx

import { AttractionDetailView } from '@/app/attractions/[slug]/AttractionDetailView';

interface PageProps {
  params: { slug: string };
}

export default function AttractionDetailPage({ params }: PageProps) {
  return <AttractionDetailView slug={params.slug} />;
}