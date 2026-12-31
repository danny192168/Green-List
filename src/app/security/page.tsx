import type { Metadata } from 'next';
import { SecurityView } from '@/components/SecurityView';

export const metadata: Metadata = {
  title: 'Responsible disclosure',
  description:
    'How to privately report a security problem in GreenList, what is in scope, and what happens next.',
};

export default function SecurityPage() {
  return <SecurityView />;
}
