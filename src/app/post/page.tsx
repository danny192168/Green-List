import type { Metadata } from 'next';
import { PostView } from '@/components/PostView';

export const metadata: Metadata = {
  title: 'Post an item',
  description: 'List something for free, for sale, or for swap with neighbors around Baguio.',
};

export default function PostPage() {
  return <PostView />;
}
