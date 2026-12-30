import type { Metadata } from 'next';
import { SignInView } from '@/components/SignInView';

export const metadata: Metadata = {
  title: 'Sign in',
  description: 'Sign in to GreenList to save things, ask for them, and keep track of what you post.',
};

export default function SignInPage() {
  return <SignInView />;
}
