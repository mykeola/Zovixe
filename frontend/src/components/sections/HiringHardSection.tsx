'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Users, X, Check } from 'lucide-react';

interface HiringHardSectionProps {
  onBookCallClick?: () => void;
}

export const HiringHardSection: React.FC<HiringHardSectionProps> = ({ onBookCallClick }) => {
  const traditionalProblems = [
    'Months-long hiring cycles',
    'Expensive local talent costs',
    'High turnover and training overhead',
    'Scaling bottlenecks',
    'Time zone coverage gaps',
  ];

  const fdeSolutions = [
    'Pre-vetted FDE teams ready in weeks',
    'Cost-effective global talent',
    'Managed teams with zero turnover risk',
    'Scale up or down instantly',
    'USA, South America & India coverage',
  ];

  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-12 bg-[#FAFAF8] relative overflow-hidden">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#0A0A0A] leading-tight"
          >
            Hiring Engineers is Hard. We Make It{' '}
            <span className="text-[#059669] italic font-serif">Easy.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-4 text-base sm:text-lg text-neutral-600 leading-relaxed"
          >
            Every company needs great developers. We build and deploy FDE teams so you can focus
            on your product.
          </motion.p>
        </div>

        {/* Comparison Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {/* Card 1: Traditional Hiring (Pain Points) */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative bg-white rounded-3xl p-8 sm:p-10 border border-red-200/70 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow"
          >
            {/* Soft subtle red indicator line at top */}
            <div className="absolute top-0 left-8 right-8 h-1 bg-red-400/80 rounded-b-full" />

            <div>
              {/* Header */}
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-red-500 flex-shrink-0">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#0A0A0A] tracking-tight">
                  Traditional Hiring
                </h3>
              </div>

              {/* Bullet list */}
              <ul className="space-y-4">
                {traditionalProblems.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3.5 text-neutral-700 text-sm sm:text-base">
                    <span className="w-5 h-5 rounded-full flex items-center justify-center text-red-500 bg-red-50 flex-shrink-0 text-xs font-bold">
                      <X className="w-3.5 h-3.5 stroke-[2.5]" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Card 2: FDE Teams (Zovixe Advantage) */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative bg-white rounded-3xl p-8 sm:p-10 border border-emerald-300 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow ring-1 ring-emerald-500/10"
          >
            {/* Emerald indicator line at top */}
            <div className="absolute top-0 left-8 right-8 h-1 bg-emerald-500 rounded-b-full" />

            <div>
              {/* Header */}
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 flex-shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#0A0A0A] tracking-tight">
                  FDE Teams
                </h3>
              </div>

              {/* Bullet list */}
              <ul className="space-y-4">
                {fdeSolutions.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3.5 text-neutral-800 text-sm sm:text-base font-medium">
                    <span className="w-5 h-5 rounded-full flex items-center justify-center text-emerald-600 bg-emerald-50 flex-shrink-0 text-xs font-bold">
                      <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {onBookCallClick && (
              <div className="mt-8 pt-6 border-t border-emerald-100 flex items-center justify-between">
                <span className="text-xs text-emerald-700 font-medium">Ready to deploy within 2 weeks</span>
                <button
                  type="button"
                  onClick={onBookCallClick}
                  className="text-xs font-semibold text-emerald-700 hover:text-emerald-900 underline underline-offset-4"
                >
                  Request Team &rarr;
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
