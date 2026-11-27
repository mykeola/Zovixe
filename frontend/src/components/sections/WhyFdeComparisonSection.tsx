'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { SectionDivider } from '@/components/ui/SectionDivider';

export const WhyFdeComparisonSection: React.FC = () => {
  const comparisonRows = [
    {
      capability: 'Time to Deploy Team',
      fde: '6-8 weeks',
      outsourcing: '3-5 months',
      inhouse: '6 months',
      fdeHighlight: true,
    },
    {
      capability: 'Pre-Vetted Engineers',
      fde: true,
      outsourcing: '— varies',
      inhouse: false,
    },
    {
      capability: 'Global Talent Pool',
      fde: true,
      outsourcing: '— limited',
      inhouse: false,
    },
    {
      capability: 'Flexible Scaling',
      fde: true,
      outsourcing: '— varies',
      inhouse: false,
    },
    {
      capability: 'No Recruiting Overhead',
      fde: true,
      outsourcing: true,
      inhouse: false,
    },
    {
      capability: 'Simple Monthly Pricing',
      fde: true,
      outsourcing: '— varies',
      inhouse: '— n/a',
    },
    {
      capability: 'Replacement Guarantee',
      fde: true,
      outsourcing: '— varies',
      inhouse: false,
    },
    {
      capability: 'Path to Direct Hire',
      fde: true,
      outsourcing: '— extra cost',
      inhouse: '— n/a',
    },
    {
      capability: 'Timezone Coverage',
      fde: '3 regions',
      outsourcing: '— limited',
      inhouse: '— limited',
      fdeHighlight: true,
    },
  ];

  const renderCellContent = (value: string | boolean) => {
    if (value === true) {
      return (
        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#F5C518] text-black shadow-xs mx-auto">
          <Check className="w-3.5 h-3.5 stroke-[3]" />
        </span>
      );
    }
    if (value === false) {
      return (
        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-red-50 text-red-500 border border-red-200/60 shadow-xs mx-auto">
          <X className="w-3.5 h-3.5 stroke-[2.5]" />
        </span>
      );
    }
    return <span className="text-neutral-500 text-sm">{value}</span>;
  };

  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-12 bg-white relative overflow-hidden border-y border-neutral-200/60">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <SectionDivider label="Capability Matrix" className="mb-5" />
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#0A0A0A]"
          >
            Why FDE Team?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
            className="mt-3 text-base sm:text-lg text-neutral-600"
          >
            Compare us to traditional outsourcing and in-house hiring.
          </motion.p>
        </div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
          className="overflow-x-auto rounded-2xl border border-neutral-200/80 shadow-sm bg-white"
        >
          <table className="w-full text-left border-collapse min-w-[620px]">
            <thead>
              <tr className="border-b border-neutral-200">
                <th className="py-5 px-6 text-sm font-semibold text-neutral-500 w-1/4">
                  Capability
                </th>
                <th className="py-5 px-6 text-center w-1/4 bg-[#F5C518]/20 border-x border-[#F5C518]/40">
                  <div className="text-black font-extrabold text-base tracking-tight">FDE Team</div>
                  <div className="text-xs text-[#92400E] font-bold">Our Approach</div>
                </th>
                <th className="py-5 px-6 text-center w-1/4 text-neutral-800">
                  <div className="font-bold text-sm sm:text-base text-neutral-900">Traditional Outsourcing</div>
                  <div className="text-xs text-neutral-500 font-normal">Traditional</div>
                </th>
                <th className="py-5 px-6 text-center w-1/4 text-neutral-800">
                  <div className="font-bold text-sm sm:text-base text-neutral-900">In-House Hiring</div>
                  <div className="text-xs text-neutral-500 font-normal">DIY</div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-150">
              {comparisonRows.map((row, index) => (
                <tr key={index} className="hover:bg-neutral-50/50 transition-colors">
                  <td className="py-4 px-6 text-sm font-medium text-neutral-900">
                    {row.capability}
                  </td>
                  <td className="py-4 px-6 text-center bg-[#F5C518]/10 border-x border-[#F5C518]/25">
                    {typeof row.fde === 'string' ? (
                      <span className="font-extrabold text-xs sm:text-sm text-black bg-[#F5C518] px-3 py-1 rounded-full shadow-xs inline-block">
                        {row.fde}
                      </span>
                    ) : (
                      renderCellContent(row.fde)
                    )}
                  </td>
                  <td className="py-4 px-6 text-center">
                    {typeof row.outsourcing === 'string' ? (
                      <span className="text-sm text-neutral-600">{row.outsourcing}</span>
                    ) : (
                      renderCellContent(row.outsourcing)
                    )}
                  </td>
                  <td className="py-4 px-6 text-center">
                    {typeof row.inhouse === 'string' ? (
                      <span className="text-sm text-neutral-600">{row.inhouse}</span>
                    ) : (
                      renderCellContent(row.inhouse)
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  );
};
