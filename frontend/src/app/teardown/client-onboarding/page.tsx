import type { Metadata } from 'next';
import { TeardownPageClient } from '@/components/teardown/TeardownPageClient';
import { CLIENT_ONBOARDING_TEARDOWN } from '@/data/clientOnboardingTeardownData';

export const metadata: Metadata = {
  title: 'Zovixe | Interactive Workflow Teardown: Automated KYC & Client Onboarding',
  description:
    'Interactive architectural teardown showing how 15–50 person advisory and tax firms cut client onboarding and KYC review from 4.2 hours to 6 minutes.',
  openGraph: {
    title: 'Zovixe | Interactive Workflow Teardown: Automated KYC & Client Onboarding',
    description:
      'See how forward-deployed AI pipelines extract, cross-verify, and audit unstructured client packets directly inside your existing practice stack.',
    type: 'website',
  },
};

export default function ClientOnboardingTeardownPage() {
  return <TeardownPageClient config={CLIENT_ONBOARDING_TEARDOWN} />;
}
