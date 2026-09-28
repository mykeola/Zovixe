'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/sections/Navbar';
import { HeroDashboard } from '@/components/sections/HeroDashboard';
import { ServicesStatsGrid } from '@/components/sections/ServicesStatsGrid';
import { WhyUsSection } from '@/components/sections/WhyUsSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { PortfolioSection } from '@/components/sections/PortfolioSection';
import CustomerReviews from '@/components/sections/CustomerReviews';
import { ClientLogos } from '@/components/sections/ClientLogos';
import { InfiniteMarquee } from '@/components/sections/InfiniteMarquee';
import { Footer } from '@/components/sections/Footer';
import { BookCallModal } from '@/components/modals/BookCallModal';

export default function DemoDashboardPage() {
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);

  const handleOpenBookModal = () => setIsBookModalOpen(true);
  const handleCloseBookModal = () => setIsBookModalOpen(false);

  return (
    <main className="min-h-screen relative flex flex-col bg-[#FAFAF8]">
      <Navbar onBookCallClick={handleOpenBookModal} />
      <HeroDashboard onBookCallClick={handleOpenBookModal} />
      <ServicesStatsGrid />
      <WhyUsSection />
      <AboutSection />
      <PortfolioSection />
      <ClientLogos />
      <CustomerReviews />
      <InfiniteMarquee onBookCallClick={handleOpenBookModal} />
      <Footer onBookCallClick={handleOpenBookModal} />
      <BookCallModal isOpen={isBookModalOpen} onClose={handleCloseBookModal} />
    </main>
  );
}
