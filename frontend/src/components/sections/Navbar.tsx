'use client';

import React from 'react';
import { Button } from '@/components/ui/Button';

interface NavbarProps {
  onBookCallClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onBookCallClick }) => {
  return (
    <header className="fixed top-5 inset-x-0 z-40 flex justify-center px-4 pointer-events-none">
      <nav className="pointer-events-auto flex items-center justify-between gap-4 md:gap-8 bg-[#0A0A0A] text-white px-5 py-2.5 rounded-full border border-neutral-800/90 shadow-2xl backdrop-blur-md max-w-2xl w-full transition-all duration-300">
        {/* Wordmark logo */}
        <a
          href="#"
          className="text-base sm:text-lg font-bold tracking-tight text-white hover:text-[#F5C518] transition-colors"
        >
          Zovixe Digital Studio
        </a>

        {/* Center navigation links */}
        <div className="hidden sm:flex items-center gap-6 text-xs md:text-sm font-normal text-neutral-300">
          <a
            href="#why-us"
            className="hover:text-white transition-colors"
          >
            Why Us
          </a>
          <a
            href="#about-us"
            className="hover:text-white transition-colors"
          >
            About Us
          </a>
          <a
            href="#portfolio"
            className="hover:text-white transition-colors"
          >
            Portfolio
          </a>
          <a
            href="/blog"
            className="hover:text-[#F5C518] transition-colors"
          >
            Blog
          </a>
        </div>

        {/* Right CTA */}
        <Button
          size="sm"
          variant="yellow"
          showArrow={false}
          onClick={onBookCallClick}
          className="text-xs font-semibold px-4 py-1.5 shadow-sm"
        >
          Book a call
        </Button>
      </nav>
    </header>
  );
};
