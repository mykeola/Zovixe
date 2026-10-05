'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Brain, Zap } from 'lucide-react';

export const ModelPartnersSection: React.FC = () => {
  const partners = [
    {
      name: 'Anthropic',
      family: 'Claude',
      icon: Sparkles,
      iconColor: 'bg-red-50 text-red-600 border border-red-200/70',
      dotColor: 'bg-red-500',
      points: [
        'Long-context reasoning & analysis',
        'Constitutional AI safety guarantees',
        'Best-in-class for legal, policy & research workflows',
        'Reliable structured output for document-heavy enterprise pipelines',
      ],
    },
    {
      name: 'OpenAI',
      family: 'GPT & o-series',
      icon: Brain,
      iconColor: 'bg-[#F5C518]/20 text-black border border-[#F5C518]/50',
      dotColor: 'bg-[#F5C518]',
      points: [
        'Frontier multimodal reasoning (text, image, voice)',
        'Mature tool-use & agentic frameworks',
        'Broadest enterprise ecosystem & SDKs',
        'Fine-tuning and evals for domain-specific accuracy',
      ],
    },
    {
      name: 'Google',
      family: 'Gemini & Vertex AI',
      icon: Zap,
      iconColor: 'bg-red-50 text-red-600 border border-red-200/70',
      dotColor: 'bg-red-500',
      points: [
        'Massive context windows (1M+ tokens)',
        'Native multimodal (video, audio, code)',
        'Deep integration with Google Cloud & Workspace',
        'Enterprise agent platforms purpose-built for regulated sectors like financial services',
      ],
    },
  ];

  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-12 bg-[#FAFAF8] relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Top Badge & Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5C518]/15 border border-[#F5C518]/50 text-black text-xs sm:text-sm font-bold mb-6 shadow-2xs"
          >
            <Sparkles className="w-3.5 h-3.5 fill-[#F5C518] text-black" />
            <span>Model-Agnostic AI Implementation Partner</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#0A0A0A] leading-tight"
          >
            Equal Partners with Anthropic, OpenAI &amp; Google
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-base sm:text-lg text-neutral-600 leading-relaxed"
          >
            We don't lock you into a single vendor. Our Forward Deployed Engineers select the right
            model &mdash; Claude, GPT, or Gemini &mdash; for every task, then orchestrate them
            together for the best outcome at the lowest cost.
          </motion.p>
        </div>

        {/* 3 Partner Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {partners.map((partner, index) => {
            const Icon = partner.icon;
            return (
              <motion.div
                key={partner.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="bg-white rounded-3xl p-8 sm:p-9 border border-neutral-200/80 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Icon badge */}
                  <div className={`w-12 h-12 rounded-2xl ${partner.iconColor} flex items-center justify-center mb-6`}>
                    <Icon className="w-6 h-6 stroke-[2]" />
                  </div>

                  {/* Title & Family */}
                  <h3 className="text-xl sm:text-2xl font-bold text-[#0A0A0A] tracking-tight">
                    {partner.name}
                  </h3>
                  <div className="text-xs sm:text-sm text-neutral-500 font-medium mt-0.5 mb-6">
                    {partner.family}
                  </div>

                  {/* Bullet points */}
                  <ul className="space-y-3.5">
                    {partner.points.map((pt, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-3 text-neutral-700 text-xs sm:text-sm leading-relaxed">
                        <span className={`w-1.5 h-1.5 rounded-full ${partner.dotColor} mt-2 flex-shrink-0`} />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
