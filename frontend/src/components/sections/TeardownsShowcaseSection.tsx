'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, FileSpreadsheet, ShieldCheck } from 'lucide-react';
import { SectionDivider } from '@/components/ui/SectionDivider';
import { MotionReveal } from '@/components/ui/MotionReveal';

interface TeardownCardItem {
  href: string;
  eyebrow: string;
  title: string;
  description: string;
  beforeMetric: string;
  afterMetric: string;
  highlights: string[];
  icon: React.ComponentType<{ className?: string }>;
}

const TEARDOWNS: TeardownCardItem[] = [
  {
    href: '/teardown/client-onboarding',
    eyebrow: 'Advisory, Tax & Accounting Ops',
    title: 'Automated KYC & Client Onboarding Pipeline',
    description:
      'See how forward-deployed AI pipelines extract, cross-verify, and audit unstructured client packets directly inside your existing practice stack.',
    beforeMetric: '4.2 hrs manual',
    afterMetric: '6 mins automated',
    highlights: ['Before vs. After Flow', 'Practice ROI Calculator', 'Live KYC Sandbox'],
    icon: ShieldCheck,
  },
  {
    href: '/teardown/proposal',
    eyebrow: 'Management Consulting & Advisory Ops',
    title: 'Automated RFP & Proposal Synthesis Engine',
    description:
      "Turn messy discovery notes and 60-page RFPs into citation-backed, partner-ready proposals grounded in your firm's past decks and rate cards.",
    beforeMetric: '11.5 hrs manual',
    afterMetric: '25 mins automated',
    highlights: ['Private SharePoint RAG', 'Unbilled Time ROI', 'Live RFP Sandbox'],
    icon: FileSpreadsheet,
  },
];

export const TeardownsShowcaseSection: React.FC = () => {
  return (
    <section
      id="teardowns"
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-12 bg-[#FAFAF8] border-t border-neutral-200/70 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <SectionDivider label="Interactive Systems Teardowns" className="mb-5" />
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#0A0A0A] leading-tight"
          >
            Inspect our <span className="italic font-serif text-[#E5B70E]">live</span> architecture
            blueprints
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
            className="mt-4 text-sm sm:text-base md:text-lg text-neutral-600 leading-relaxed"
          >
            Explore interactive Before vs. After workflows, practice ROI models, and live extraction
            sandboxes built by Zovixe Forward Deployed Engineers.
          </motion.p>
        </div>

        <MotionReveal delay={0.14} y={24} className="w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {TEARDOWNS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group relative bg-white hover:bg-[#0A0A0A] text-[#0A0A0A] hover:text-white rounded-3xl p-7 sm:p-9 border border-[#ECECE8] hover:border-[#F5C518] shadow-card hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="inline-flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-2xl bg-[#F5C518]/15 border border-[#F5C518]/40 text-black group-hover:bg-[#F5C518] flex items-center justify-center flex-shrink-0 transition-colors">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="font-mono text-[11px] uppercase tracking-wider font-semibold text-neutral-500 group-hover:text-[#F5C518] transition-colors">
                          {item.eyebrow}
                        </span>
                      </div>

                      <span className="w-9 h-9 rounded-full border border-[#ECECE8] group-hover:border-white/20 flex items-center justify-center text-neutral-600 group-hover:text-[#F5C518] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-3">
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-neutral-600 group-hover:text-neutral-300 leading-relaxed mb-6 transition-colors">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-neutral-100 group-hover:border-white/10 space-y-4 transition-colors">
                    <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                      <span className="line-through text-neutral-400">{item.beforeMetric}</span>
                      <span className="h-3 w-px bg-neutral-300 group-hover:bg-white/20" />
                      <span className="font-bold text-emerald-700 group-hover:text-[#F5C518]">
                        {item.afterMetric}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-mono text-neutral-500 group-hover:text-neutral-300">
                      {item.highlights.map((feat, idx) => (
                        <React.Fragment key={feat}>
                          {idx > 0 && (
                            <span
                              className="h-3 w-px bg-neutral-300 group-hover:bg-white/20"
                              aria-hidden="true"
                            />
                          )}
                          <span>{feat}</span>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </MotionReveal>
      </div>
    </section>
  );
};
