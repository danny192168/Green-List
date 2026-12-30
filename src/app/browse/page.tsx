import { Suspense } from 'react';
import type { Metadata } from 'next';
import { BrowseSkeleton, BrowseView } from '@/components/BrowseView';

export const metadata: Metadata = {
  title: 'Browse the board',
  description:
    'Everything neighbors are passing on in Baguio right now — free, for sale, or up for a swap.',
};

export default function BrowsePage() {
  return (
    <Suspense fallback={<BrowseSkeleton />}>
      <BrowseView />
    </Suspense>
  );
}
