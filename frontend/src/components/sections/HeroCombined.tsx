'use client';

import React from 'react';
import { Button } from '@/components/ui/Button';
import { siteData } from '@/data/siteData';
import { motion } from 'framer-motion';
import { BlurText } from '@/components/ui/BlurText';
import { CombinedGlobeMorph } from '@/components/ui/CombinedGlobeMorph';

interface HeroProps {
  onBookCallClick: () => void;
}

export const HeroCombined: React.FC<HeroProps> = ({ onBookCallClick }) => {
  return (
    <div className="relative w-full overflow-hidden">
      <CombinedGlobeMorph />
      <section className="relative z-10 pt-32 sm:pt-40 md:pt-44 pb-14 sm:pb-20 px-4 sm:px-6 max-w-5xl mx-auto text-center flex flex-col items-center">
        {/* Subtle background glow */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-96 h-52 bg-[#F5C518]/10 blur-[100px] pointer-events-none rounded-full" />

        {/* Main Headline */}
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#0A0A0A] leading-[1.08] max-w-4xl"
        >
          Scale Your Operations with <br className="hidden sm:inline" />
          Intelligent Systems <span className="inline-block text-neutral-800 transition-transform duration-300 hover:translate-x-1 hover:-translate-y-1 font-normal">↗</span>
        </motion.h1>

        {/* Subtext */}
        <BlurText 
          text={siteData.brand.subtext}
          className="mt-6 text-sm sm:text-base md:text-lg text-neutral-600 max-w-xl mx-auto leading-relaxed"
          delay={0.2}
        />

        {/* Centered Yellow CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center gap-4 justify-center"
        >
          <Button
            size="lg"
            variant="yellow"
            showArrow={true}
            onClick={onBookCallClick}
            className="px-8 py-3.5 text-sm sm:text-base font-semibold shadow-md"
          >
            Request a Free Systems Audit
          </Button>
          <a 
            href="#about-us" 
            className="text-sm sm:text-base font-medium text-neutral-700 hover:text-black transition-colors"
          >
            See How We Work
          </a>
        </motion.div>
      </section>
    </div>
  );
};
