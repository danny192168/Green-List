import type { Metadata } from 'next';
import { DonateView } from '@/components/DonateView';

export const metadata: Metadata = {
  title: 'Make a donation',
  description:
    'GreenList is free to use. If you would like to help keep it online and growing, here are the ways to donate.',
};

export default function DonatePage() {
  return <DonateView />;
}
