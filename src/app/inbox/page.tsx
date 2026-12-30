import type { Metadata } from 'next';
import { InboxView } from '@/components/InboxView';

export const metadata: Metadata = {
  title: 'Inbox',
  description: 'Chats with neighbors about listings and pickups.',
};

export default function InboxPage() {
  return <InboxView />;
}
