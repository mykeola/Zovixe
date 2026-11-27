'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { Navbar } from '@/components/sections/Navbar';
import { Hero } from '@/components/sections/Hero';
import { ServicesStatsGrid } from '@/components/sections/ServicesStatsGrid';
import { HiringHardSection } from '@/components/sections/HiringHardSection';
import { WhyUsSection } from '@/components/sections/WhyUsSection';
import { WhyFdeComparisonSection } from '@/components/sections/WhyFdeComparisonSection';
import { ModelPartnersSection } from '@/components/sections/ModelPartnersSection';
import { ProductionAgentsSection } from '@/components/sections/ProductionAgentsSection';
import { TeardownsShowcaseSection } from '@/components/sections/TeardownsShowcaseSection';
import { EngagementModelsSection } from '@/components/sections/EngagementModelsSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { PortfolioSection } from '@/components/sections/PortfolioSection';
import CustomerReviews from '@/components/sections/CustomerReviews';
import { ClientLogos } from '@/components/sections/ClientLogos';
import { InfiniteMarquee } from '@/components/sections/InfiniteMarquee';
import { Footer } from '@/components/sections/Footer';

// Code-split BookCallModal and AiAgentWidget so they load asynchronously on demand
const BookCallModal = dynamic(
  () => import('@/components/modals/BookCallModal').then((mod) => mod.BookCallModal),
  { ssr: false }
);

const AiAgentWidget = dynamic(
  () => import('@/components/ui/AiAgentWidget').then((mod) => mod.AiAgentWidget),
  { ssr: false }
);

export default function HomePage() {
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>('AI Implementation Partner');

  const handleOpenBookModal = (service?: string) => {
    if (service) {
      setSelectedService(service);
    }
    setIsBookModalOpen(true);
  };

  const handleCloseBookModal = () => {
    setIsBookModalOpen(false);
  };

  return (
    <main className="min-h-screen relative flex flex-col bg-[#FAFAF8]">
      {/* 1. Floating Pill Navbar */}
      <Navbar onBookCallClick={() => handleOpenBookModal()} />

      {/* 2. Hero Section */}
      <Hero onBookCallClick={() => handleOpenBookModal('AI Implementation Partner')} />

      {/* 3. Stats / Services 3-column row */}
      <ServicesStatsGrid />

      {/* 4. Hiring Engineers is Hard. We Make It Easy (Traditional Hiring vs FDE Teams) */}
      <HiringHardSection onBookCallClick={() => handleOpenBookModal('Forward Deployed Engineering')} />

      {/* 5. Why Partner With Us (Full-width dark section) */}
      <WhyUsSection />

      {/* 6. Why FDE Team? 9-Capability Comparison Matrix */}
      <WhyFdeComparisonSection />

      {/* 7. Model-Agnostic Partner: Anthropic, OpenAI, Google */}
      <ModelPartnersSection />

      {/* 8. 10 Production-Ready AI Agents Interactive Catalog */}
      <ProductionAgentsSection onBookCallClick={(agent) => handleOpenBookModal(agent || 'Enterprise AI Implementation')} />

      {/* 8b. Interactive Workflow Teardowns (Client Onboarding & RFP Proposals) */}
      <TeardownsShowcaseSection />

      {/* 9. Flexible Engagement Models (Dedicated FDE, Project Pods, Startup Accelerator) */}
      <EngagementModelsSection onBookCallClick={(model) => handleOpenBookModal(model || 'Forward Deployed Engineering')} />

      {/* 10. Get to Know Us a Little More (Team photo + #1 Team card) */}
      <AboutSection />

      {/* 11. Portfolio Showcase with Interactive Category Filters */}
      <PortfolioSection />

      {/* 12. Client Logos */}
      <ClientLogos />

      {/* 13. Customer Reviews */}
      <CustomerReviews />

      {/* 14. Full-width Yellow CTA Ticker */}
      <InfiniteMarquee onBookCallClick={() => handleOpenBookModal()} />

      {/* 15. Footer */}
      <Footer onBookCallClick={() => handleOpenBookModal()} />

      {/* Lead Capture Modal connected to Laravel 11 backend API */}
      <BookCallModal
        isOpen={isBookModalOpen}
        onClose={handleCloseBookModal}
        initialService={selectedService}
      />

      {/* Autonomous AI Systems Architect Floating Agent */}
      <AiAgentWidget onBookCallClick={(service) => handleOpenBookModal(service || 'AI Implementation Partner')} />
    </main>
  );
}
