'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

interface FooterProps {
  onBookCallClick: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onBookCallClick }) => {
  return (
    <footer id="contact" className="bg-[#0A0A0A] text-white pt-16 sm:pt-20 pb-12 px-4 sm:px-6 lg:px-12 border-t border-neutral-900">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10 pb-12 border-b border-neutral-800">
          <div className="max-w-2xl">
            <div className="mb-6 flex items-center gap-3">
              <img
                src="/images/zovixe-wordmark-white.webp"
                alt="Zovixe Digital Studio"
                width={160}
                height={66}
                className="h-9 sm:h-10 w-auto object-contain"
                loading="lazy"
              />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
              Ready to Remove Your Operational Bottlenecks?
            </h2>
            <p className="mt-4 text-sm sm:text-base text-neutral-400 leading-relaxed">
              The first step isn't a sales pitch, it's a diagnosis. We offer a high-value, no-obligation systems audit to founders and business owners. We will analyze your current workflows, identify your biggest points of friction, and provide a structural architectural blueprint on how AI can streamline your operations.
            </p>
          </div>

          <div className="flex-shrink-0">
            <Button
              size="lg"
              variant="yellow"
              showArrow={true}
              onClick={onBookCallClick}
              className="w-full sm:w-auto px-8 py-4 font-semibold"
            >
              Book Your Structural Systems Audit Today
            </Button>
          </div>
        </div>

        {/* Bottom Nav & Legal */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-neutral-500">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-5 gap-y-2">
            <Link href="/#why-us" className="hover:text-white transition-colors">
              Why Us
            </Link>
            <Link href="/#about-us" className="hover:text-white transition-colors">
              About Us
            </Link>
            <Link href="/#portfolio" className="hover:text-white transition-colors">
              Portfolio
            </Link>
            <span className="hidden sm:inline-block h-3 w-px bg-neutral-800" aria-hidden="true" />
            <Link href="/teardown/client-onboarding" className="hover:text-[#F5C518] transition-colors">
              Onboarding Teardown
            </Link>
            <Link href="/teardown/proposal" className="hover:text-[#F5C518] transition-colors">
              Proposal Teardown
            </Link>
            <span className="hidden sm:inline-block h-3 w-px bg-neutral-800" aria-hidden="true" />
            <a href="mailto:hello@zovixe.com" className="hover:text-white transition-colors">
              hello@zovixe.com
            </a>
          </div>

          <div className="flex items-center gap-2">
            <img
              src="/images/zovixe-icon.webp"
              alt="Zovixe"
              width={16}
              height={16}
              className="w-4 h-4 object-contain opacity-80"
              loading="lazy"
            />
            <p>© 2026 Zovixe Digital Studio. All rights reserved.</p>
          </div>
          <p>Mivex Capital Group.</p>
        </div>
      </div>
    </footer>
  );
};
