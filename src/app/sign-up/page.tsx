import type { Metadata } from 'next';
import { SignUpView } from '@/components/SignUpView';

export const metadata: Metadata = {
  title: 'Join GreenList',
  description: 'One account for the neighborhood board: save things, ask for them, and post your own.',
};

export default function SignUpPage() {
  return <SignUpView />;
}
