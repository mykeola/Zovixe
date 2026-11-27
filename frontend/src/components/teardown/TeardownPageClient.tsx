'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Layers, ShieldCheck } from 'lucide-react';
import { Navbar } from '@/components/sections/Navbar';
import { InfiniteMarquee } from '@/components/sections/InfiniteMarquee';
import { Footer } from '@/components/sections/Footer';
import { BlurText } from '@/components/ui/BlurText';
import { NetworkGraph } from '@/components/ui/NetworkGraph';
import { SectionDivider } from '@/components/ui/SectionDivider';
import { WorkflowComparisonSection } from '@/components/teardown/WorkflowComparisonSection';
import { RoiCalculatorSection } from '@/components/teardown/RoiCalculatorSection';
import { LivePipelineSandboxSection } from '@/components/teardown/LivePipelineSandboxSection';
import { CALENDLY_URL } from '@/data/clientOnboardingTeardownData';
import { TeardownConfig } from '@/types/teardown';

const BookCallModal = dynamic(
  () => import('@/components/modals/BookCallModal').then((mod) => mod.BookCallModal),
  { ssr: false }
);

const AiAgentWidget = dynamic(
  () => import('@/components/ui/AiAgentWidget').then((mod) => mod.AiAgentWidget),
  { ssr: false }
);

interface TeardownPageClientProps {
  config: TeardownConfig;
}

export const TeardownPageClient: React.FC<TeardownPageClientProps> = ({ config }) => {
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>(config.cta.defaultModalService);

  const handleOpenBookModal = (service?: string) => {
    if (service) {
      setSelectedService(service);
    }
    setIsBookModalOpen(true);
  };

  return (
    <main className="min-h-screen relative flex flex-col bg-[#FAFAF8] text-[#0A0A0A]">
      {/* Floating Pill Navbar */}
      <Navbar onBookCallClick={() => handleOpenBookModal()} />

      {/* Hero Section */}
      <div className="relative w-full overflow-hidden">
        <NetworkGraph />
        <section className="relative z-10 pt-28 sm:pt-36 md:pt-40 pb-14 sm:pb-20 px-4 sm:px-6 max-w-5xl mx-auto text-center flex flex-col items-center">
          {/* Subtle Yellow Radial Glow */}
          <div className="absolute top-12 left-1/2 -translate-x-1/2 w-80 sm:w-[28rem] h-52 bg-[#F5C518]/15 blur-[100px] pointer-events-none rounded-full" />

          {/* Header Eyebrow Divider */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="w-full mb-7"
          >
            <SectionDivider label={`Zovixe // FDE Systems Teardown · ${config.hero.industryBadge}`} />
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: 'easeOut' }}
            className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#0A0A0A] leading-[1.09] max-w-4xl"
          >
            {config.hero.headlineStart}{' '}
            <span className="line-through decoration-red-500/70 decoration-2 text-neutral-400">
              {config.hero.headlineBeforeMetric}
            </span>{' '}
            {config.hero.headlineMiddle}{' '}
            <span className="text-[#E5B70E] italic font-serif">
              {config.hero.headlineAfterMetric}
            </span>
          </motion.h1>

          {/* Subtext */}
          <BlurText
            text={config.hero.subtext}
            className="mt-6 text-sm sm:text-base md:text-lg text-neutral-600 max-w-2xl mx-auto leading-relaxed"
            delay={0.18}
          />

          {/* Quick Action & Jump Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
            className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto"
          >
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#F5C518] hover:bg-[#E5B70E] text-black font-bold text-sm sm:text-base shadow-md hover:shadow-lg hover:shadow-[#F5C518]/25 transition-all hover:-translate-y-0.5 group"
            >
              <span>Book Your 15-Min Bottleneck Check</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href="#live-sandbox"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white border border-[#ECECE8] hover:border-black text-[#0A0A0A] font-semibold text-sm sm:text-base transition-colors"
            >
              <span>{config.hero.sandboxButtonLabel}</span>
            </a>
          </motion.div>

          {/* Interactive Section Jump Navigation with Line Dividers */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-10 pt-5 border-t border-[#E6E6E0] w-full max-w-2xl flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs"
          >
            {config.hero.jumpPills.map((pill, idx) => (
              <React.Fragment key={pill.href}>
                {idx > 0 && (
                  <span className="hidden sm:inline-block h-3 w-px bg-[#D6D6CE]" aria-hidden="true" />
                )}
                <a
                  href={pill.href}
                  className="font-mono py-1 text-neutral-600 hover:text-[#0A0A0A] border-b border-transparent hover:border-[#F5C518] transition-colors"
                >
                  {pill.label}
                </a>
              </React.Fragment>
            ))}
          </motion.div>
        </section>
      </div>

      {/* Section 1: Before vs After Workflow */}
      <WorkflowComparisonSection config={config.workflow} />

      {/* Section 2: Practice Capacity & ROI Calculator */}
      <RoiCalculatorSection config={config.roi} onAuditRequest={(ctx) => handleOpenBookModal(ctx)} />

      {/* Section 3: Live Mini-Sandbox */}
      <LivePipelineSandboxSection config={config.sandbox} />

      {/* Teardown Primary CTA Box */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-12 bg-[#FAFAF8]">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="relative rounded-3xl bg-[#0A0A0A] text-white border border-[#F5C518]/35 p-7 sm:p-12 text-center shadow-2xl overflow-hidden"
          >
            <div className="absolute -top-28 left-1/2 -translate-x-1/2 w-96 h-56 bg-[#F5C518]/15 blur-[110px] pointer-events-none rounded-full" />

            <div className="relative z-10 max-w-2xl mx-auto">
              <SectionDivider
                label="Fixed-Scope Architecture Sprint"
                theme="dark"
                className="mb-5"
              />

              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white leading-tight mb-4">
                {config.cta.heading}
              </h2>

              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed mb-8">
                {config.cta.descriptionLead}{' '}
                <strong className="text-white">{config.cta.descriptionBold}</strong>
                {config.cta.descriptionTail}
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#F5C518] hover:bg-[#E5B70E] text-black font-bold text-sm sm:text-base shadow-lg shadow-[#F5C518]/20 transition-all hover:-translate-y-0.5 group"
                >
                  <span>Book Your 15-Min Bottleneck Check</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <button
                  type="button"
                  onClick={() => handleOpenBookModal(config.cta.modalSubmitService)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 hover:border-[#F5C518] text-white font-semibold text-sm transition-colors cursor-pointer"
                >
                  <Layers className="w-4 h-4 text-[#F5C518]" />
                  <span>Submit Stack Brief</span>
                </button>
              </div>

              <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-neutral-400">
                <span className="inline-flex items-center gap-1.5 text-neutral-300">
                  <ShieldCheck className="w-4 h-4 text-[#F5C518]" />
                  {config.cta.guaranteeNote}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  Zero client data training
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Full-width Yellow CTA Ticker */}
      <InfiniteMarquee onBookCallClick={() => handleOpenBookModal()} />

      {/* Footer */}
      <Footer onBookCallClick={() => handleOpenBookModal()} />

      {/* Lead Capture Modal */}
      <BookCallModal
        isOpen={isBookModalOpen}
        onClose={() => setIsBookModalOpen(false)}
        initialService={selectedService}
      />

      {/* Autonomous AI Systems Architect Floating Agent */}
      <AiAgentWidget
        onBookCallClick={(service) =>
          handleOpenBookModal(service || config.cta.defaultModalService)
        }
      />
    </main>
  );
};
