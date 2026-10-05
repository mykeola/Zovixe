'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Code, Layers, Rocket, ArrowRight } from 'lucide-react';

interface EngagementModelsSectionProps {
  onBookCallClick?: (modelName?: string) => void;
}

export const EngagementModelsSection: React.FC<EngagementModelsSectionProps> = ({
  onBookCallClick,
}) => {
  const models = [
    {
      id: 'fde-teams',
      title: 'Dedicated FDE Teams',
      superTitle: 'Your team, fully managed',
      description:
        'Full-stack developers embedded in your workflow. They work like your in-house team, just remote.',
      icon: Code,
      isPopular: false,
      features: [
        'Hand-picked engineers',
        'Your tech stack, your tools',
        'Daily standups & reporting',
        'Long-term engagement',
      ],
    },
    {
      id: 'project-pods',
      title: 'Project-Based Pods',
      superTitle: 'Ship specific features',
      description:
        'Spin up a team for a specific project or feature. We scope, build, and deliver.',
      icon: Layers,
      isPopular: true,
      features: [
        'Fixed scope & timeline',
        'End-to-end delivery',
        'QA & testing included',
        'Full code handoff',
      ],
    },
    {
      id: 'startup-accelerator',
      title: 'Startup Accelerator',
      superTitle: 'Deploy AI to your customers',
      description:
        'Already built an AI product? Our FDEs help you implement and deploy it to your enterprise customers.',
      icon: Rocket,
      isPopular: false,
      features: [
        'Customer implementation',
        'Enterprise deployment',
        'Startup-friendly pricing',
        'Scale with customers',
      ],
    },
  ];

  return (
    <section className="py-24 sm:py-32 px-4 sm:px-6 lg:px-12 bg-[#0A0D0C] text-white relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-emerald-500/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight"
          >
            <span className="text-[#10B981] italic font-serif">Flexible</span> Engagement Models
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-4 text-base sm:text-lg text-neutral-400"
          >
            Whether you need a full team or a project pod, we adapt to your needs.
          </motion.p>
        </div>

        {/* 3 Dark Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {models.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className={`relative bg-[#111714] rounded-3xl p-8 sm:p-9 border ${
                  item.isPopular
                    ? 'border-emerald-500 ring-1 ring-emerald-500/20 shadow-xl'
                    : 'border-white/10 hover:border-white/20'
                } flex flex-col justify-between transition-all`}
              >
                {/* Most Popular badge */}
                {item.isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#10B981] text-black text-[11px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full shadow-md">
                    Most Popular
                  </div>
                )}

                <div>
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-2xl bg-emerald-950/70 border border-emerald-500/30 text-[#10B981] flex items-center justify-center mb-6">
                    <Icon className="w-6 h-6 stroke-[2]" />
                  </div>

                  {/* Super-title */}
                  <span
                    className={`block text-xs font-semibold tracking-wide uppercase mb-1 ${
                      item.isPopular ? 'text-emerald-400' : 'text-neutral-400'
                    }`}
                  >
                    {item.superTitle}
                  </span>

                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-3">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed mb-8">
                    {item.description}
                  </p>

                  {/* Features List */}
                  <ul className="space-y-3.5 mb-8">
                    {item.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-3 text-xs sm:text-sm text-neutral-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] flex-shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Learn More Button */}
                <button
                  type="button"
                  onClick={() => onBookCallClick?.(item.title)}
                  className={`w-full py-3 px-5 rounded-full text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all ${
                    item.isPopular
                      ? 'bg-[#10B981] text-black hover:bg-emerald-400 font-bold shadow-lg shadow-emerald-950/40'
                      : 'bg-white/5 border border-white/15 text-white hover:bg-white/10 hover:border-white/30'
                  }`}
                >
                  <span>Learn more</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
