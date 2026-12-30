import type { Metadata } from 'next';
import { InboxView } from '@/components/InboxView';

/** Thread ids are read from the URL before rendering. */
export const instant = false;

export const metadata: Metadata = {
  title: 'Conversation',
  description: 'Chat with a neighbor about a listing and sort out a pickup.',
};

interface ThreadPageProps {
  params: Promise<{ threadId: string }>;
}

export default async function InboxThreadPage({ params }: ThreadPageProps) {
  const { threadId } = await params;
  let decoded = threadId;
  try {
    decoded = decodeURIComponent(threadId);
  } catch {
    // Keep the raw segment when it isn't valid percent-encoding.
  }
  return <InboxView threadId={decoded} />;
}
