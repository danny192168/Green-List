import type { Metadata } from 'next';
import { ReportBugView } from '@/components/ReportBugView';

export const metadata: Metadata = {
  title: 'Report a bug',
  description:
    'Something broken or confusing on GreenList? Tell us what happened on the bug report page.',
};

export default function ReportBugPage() {
  return <ReportBugView />;
}
