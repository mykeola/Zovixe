'use client';

import React from 'react';
import { siteData } from '@/data/siteData';

const FourPetalIcon: React.FC = () => (
  <svg
    className="w-7 h-7 text-[#F5C518] flex-shrink-0"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <rect x="2.5" y="2.5" width="8.5" height="8.5" rx="3.5" />
    <rect x="13" y="2.5" width="8.5" height="8.5" rx="3.5" />
    <rect x="2.5" y="13" width="8.5" height="8.5" rx="3.5" />
    <rect x="13" y="13" width="8.5" height="8.5" rx="3.5" />
  </svg>
);

export const WhyUsSection: React.FC = () => {
  return (
    <section id="why-us" className="bg-[#0A0A0A] text-white py-24 sm:py-32 px-4 sm:px-6 lg:px-12">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Heading */}
          <div className="lg:col-span-5">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-[1.15]">
              Why our clients <br className="hidden sm:inline" />
              choose us as <br className="hidden sm:inline" />
              partners
            </h2>
          </div>

          {/* Right Column: 2x2 Feature Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-12">
            {siteData.whyUs.map((feature) => (
              <div key={feature.id} className="space-y-4 group">
                <div className="transition-transform duration-300 group-hover:scale-110 origin-top-left">
                  <FourPetalIcon />
                </div>
                <h3 className="text-lg font-bold text-white tracking-tight group-hover:text-[#F5C518] transition-colors">
                  {feature.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
