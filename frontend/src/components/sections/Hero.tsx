'use client';

import React from 'react';
import { Button } from '@/components/ui/Button';
import { siteData } from '@/data/siteData';

interface HeroProps {
  onBookCallClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBookCallClick }) => {
  return (
    <section className="relative pt-32 sm:pt-40 md:pt-44 pb-14 sm:pb-20 px-4 sm:px-6 max-w-5xl mx-auto text-center flex flex-col items-center">
      {/* Subtle background glow */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-96 h-52 bg-[#F5C518]/10 blur-[100px] pointer-events-none rounded-full" />

      {/* Main Headline */}
      <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#0A0A0A] leading-[1.08] max-w-4xl">
        We drive growth to <br className="hidden sm:inline" />
        your business <span className="inline-block text-neutral-800 transition-transform duration-300 hover:translate-x-1 hover:-translate-y-1 font-normal">↗</span>
      </h1>

      {/* Subtext */}
      <p className="mt-6 text-sm sm:text-base md:text-lg text-neutral-600 max-w-xl mx-auto leading-relaxed">
        {siteData.brand.subtext}
      </p>

      {/* Centered Yellow CTA */}
      <div className="mt-8 sm:mt-10">
        <Button
          size="lg"
          variant="yellow"
          showArrow={true}
          onClick={onBookCallClick}
          className="px-8 py-3.5 text-sm sm:text-base font-semibold shadow-md"
        >
          Book a call
        </Button>
      </div>
    </section>
  );
};
