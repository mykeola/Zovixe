import type { Metadata } from 'next';
import { TeardownPageClient } from '@/components/teardown/TeardownPageClient';
import { PROPOSAL_TEARDOWN } from '@/data/proposalTeardownData';

export const metadata: Metadata = {
  title: 'Zovixe | Interactive Workflow Teardown: Automated RFP & Proposal Engine',
  description:
    "Interactive architectural teardown showing how 15–50 person consulting firms cut RFP and proposal assembly from 11.5 hours to 25 minutes using your firm's private IP.",
  openGraph: {
    title: 'Zovixe | Interactive Workflow Teardown: Automated RFP & Proposal Engine',
    description:
      "Turn messy discovery notes and 60-page RFPs into citation-backed, partner-ready proposals grounded in your firm's past decks, case studies, and rate cards.",
    type: 'website',
  },
};

export default function ProposalTeardownPage() {
  return <TeardownPageClient config={PROPOSAL_TEARDOWN} />;
}
