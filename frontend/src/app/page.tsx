'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/sections/Navbar';
import { Hero } from '@/components/sections/Hero';
import { ServicesStatsGrid } from '@/components/sections/ServicesStatsGrid';
import { WhyUsSection } from '@/components/sections/WhyUsSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { PortfolioSection } from '@/components/sections/PortfolioSection';
import CustomerReviews from '@/components/sections/CustomerReviews';
import { ClientLogos } from '@/components/sections/ClientLogos';
import { InfiniteMarquee } from '@/components/sections/InfiniteMarquee';
import { Footer } from '@/components/sections/Footer';
import { BookCallModal } from '@/components/modals/BookCallModal';

export default function HomePage() {
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);

  const handleOpenBookModal = () => {
    setIsBookModalOpen(true);
  };

  const handleCloseBookModal = () => {
    setIsBookModalOpen(false);
  };

  return (
    <main className="min-h-screen relative flex flex-col bg-[#FAFAF8]">
      {/* Floating Pill Navbar */}
      <Navbar onBookCallClick={handleOpenBookModal} />

      {/* 2. Hero Section */}
      <Hero onBookCallClick={handleOpenBookModal} />

      {/* 3. Stats / Services 3-column row */}
      <ServicesStatsGrid />

      {/* 4. Why Our Clients Choose Us (Full-width black section) */}
      <WhyUsSection />

      {/* 5. Get to Know Us a Little More (Team photo + #1 Team card) */}
      <AboutSection />

      {/* 6. Portfolio Showcase with Interactive Category Filters */}
      <PortfolioSection />

      {/* 7. Client Logos */}
      <ClientLogos />

      {/* 7.5 Customer Reviews */}
      <CustomerReviews />

      {/* 8. Full-width Yellow CTA Ticker */}
      <InfiniteMarquee onBookCallClick={handleOpenBookModal} />

      {/* Footer */}
      <Footer onBookCallClick={handleOpenBookModal} />

      {/* Lead Capture Modal connected to Laravel 11 backend API */}
      <BookCallModal
        isOpen={isBookModalOpen}
        onClose={handleCloseBookModal}
      />
    </main>
  );
}
