import type { Metadata } from 'next';
import { SavedView } from '@/components/SavedView';

export const metadata: Metadata = {
  title: 'Saved for later',
  description: 'A shortlist of things you might want from the neighborhood board.',
};

export default function SavedPage() {
  return <SavedView />;
}
