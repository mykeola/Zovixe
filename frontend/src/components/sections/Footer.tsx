'use client';

import React from 'react';
import { Button } from '@/components/ui/Button';

interface FooterProps {
  onBookCallClick: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onBookCallClick }) => {
  return (
    <footer id="contact" className="bg-[#0A0A0A] text-white pt-16 sm:pt-20 pb-12 px-4 sm:px-6 lg:px-12 border-t border-neutral-900">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-12 border-b border-neutral-800">
          <div>
            <span className="text-2xl font-bold tracking-tight text-white">
              FirstPlace
            </span>
            <p className="mt-2 text-xs sm:text-sm text-neutral-400 max-w-sm">
              We drive exponential growth and brand authority through data-backed creative execution.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <Button
              size="md"
              variant="yellow"
              showArrow={true}
              onClick={onBookCallClick}
            >
              Book a call
            </Button>
          </div>
        </div>

        {/* Bottom Nav & Legal */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-neutral-500">
          <div className="flex items-center gap-6">
            <a href="#why-us" className="hover:text-white transition-colors">
              Why Us
            </a>
            <a href="#about-us" className="hover:text-white transition-colors">
              About Us
            </a>
            <a href="#portfolio" className="hover:text-white transition-colors">
              Portfolio
            </a>
            <a href="mailto:hello@firstplacemarketing.com" className="hover:text-white transition-colors">
              hello@firstplacemarketing.com
            </a>
          </div>

          <p>© 2026 FirstPlace Agency. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
