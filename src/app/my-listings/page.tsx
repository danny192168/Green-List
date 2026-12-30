import type { Metadata } from 'next';
import { MyListingsView } from '@/components/MyListingsView';

export const metadata: Metadata = {
  title: 'My listings',
  description: 'The things you have posted — on the board, pending, or handed over.',
};

export default function MyListingsPage() {
  return <MyListingsView />;
}
