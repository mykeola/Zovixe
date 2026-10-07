'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Monitor,
  Calendar,
  TrendingUp,
  Calculator,
  Search,
  Scale,
  BookOpen,
  CalendarCheck,
  FileCheck,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';

interface ProductionAgentsSectionProps {
  onBookCallClick?: (serviceOrAgent?: string) => void;
}

interface AgentItem {
  id: string;
  name: string;
  category: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const ProductionAgentsSection: React.FC<ProductionAgentsSectionProps> = ({
  onBookCallClick,
}) => {
  const agents: AgentItem[] = [
    {
      id: 'pitch-builder',
      name: 'Pitch Builder',
      category: 'RESEARCH & CLIENT COVERAGE',
      description:
        'Pitch Builder is a production-ready AI agent for investment banking coverage teams. It generates target lists, builds comparable-company sets, and drafts full presentation decks.',
      icon: Monitor,
    },
    {
      id: 'kyc-screener',
      name: 'KYC Screener',
      category: 'FINANCE & OPERATIONS',
      description:
        'KYC Screener is the AI agent compliance teams have been waiting for. It assembles the full entity file, parses source documents in any language, and screens against global sanctions.',
      icon: ShieldCheck,
    },
    {
      id: 'month-end-closer',
      name: 'Month-End Closer',
      category: 'FINANCE & OPERATIONS',
      description:
        'Month-End Closer is your AI controller. It runs the close checklist, prepares standard and recurring journal entries, reconciles control accounts, and produces variance analysis.',
      icon: CalendarCheck,
    },
    {
      id: 'meeting-preparer',
      name: 'Meeting Preparer',
      category: 'EXECUTIVE & CLIENT COVERAGE',
      description:
        'Aggregates CRM notes, recent earnings transcripts, and regulatory filings to create structured executive briefing memos and talking points before critical stakeholder meetings.',
      icon: Calendar,
    },
    {
      id: 'earnings-reviewer',
      name: 'Earnings Reviewer',
      category: 'RESEARCH & ANALYSIS',
      description:
        'Digests quarterly 10-Qs, transcripts, and financial tables within seconds, highlighting sentiment shifts, guidance revisions, and margin trends across peers.',
      icon: TrendingUp,
    },
    {
      id: 'model-builder',
      name: 'Model Builder',
      category: 'FINANCIAL MODELING',
      description:
        'Translates operating assumptions into clean, audit-ready multi-statement financial models with dynamic formulas, debt schedules, and sensitivity tables.',
      icon: Calculator,
    },
    {
      id: 'market-researcher',
      name: 'Market Researcher',
      category: 'STRATEGY & INTELLIGENCE',
      description:
        'Continuously tracks competitor releases, macro filings, and regulatory updates, synthesizing fragmented industry developments into actionable weekly intelligence.',
      icon: Search,
    },
    {
      id: 'valuation-reviewer',
      name: 'Valuation Reviewer',
      category: 'M&A & CAPITAL MARKETS',
      description:
        'Automates DCF modeling, precedent transaction benchmarks, and public trading comps with verifiable footnote citations linked back to original filings.',
      icon: Scale,
    },
    {
      id: 'general-ledger-reconciler',
      name: 'General Ledger Reconciler',
      category: 'ACCOUNTING & AUDIT',
      description:
        'Matches multi-currency bank feeds, ERP sub-ledgers, and invoice feeds, flagging discrepancies and drafting automated reconciliation adjustments.',
      icon: BookOpen,
    },
    {
      id: 'statement-auditor',
      name: 'Statement Auditor',
      category: 'COMPLIANCE & AUDIT',
      description:
        'Cross-checks balance sheet footings, disclosures, and related-party statements across multi-year statutory reports to guarantee IFRS and GAAP consistency.',
      icon: FileCheck,
    },
  ];

  const [activeAgentId, setActiveAgentId] = useState<string>('pitch-builder');

  // Find index of currently selected agent
  const activeIndex = agents.findIndex((a) => a.id === activeAgentId);

  // Pick 3 agents to display: active agent and adjacent agents
  const displayAgents = [
    agents[activeIndex],
    agents[(activeIndex + 1) % agents.length],
    agents[(activeIndex + 2) % agents.length],
  ];

  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-12 bg-white relative overflow-hidden border-t border-neutral-200/70">
      <div className="max-w-6xl mx-auto">
        {/* Top Badge & Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5C518]/15 border border-[#F5C518]/50 text-black text-xs sm:text-sm font-bold mb-6 shadow-2xs"
          >
            <Sparkles className="w-3.5 h-3.5 fill-[#F5C518] text-black" />
            <span>New &middot; Production-ready AI Agents</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#0A0A0A] leading-tight"
          >
            10 AI agents your{' '}
            <span className="text-[#E5B70E] italic font-serif"> team</span> can deploy in
            weeks
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
            className="mt-4 text-base sm:text-lg text-neutral-600 leading-relaxed"
          >
            From pitchbooks to KYC to month-end close. Drop these agents into your existing
            Excel, PowerPoint, Word, and Outlook workflows.
          </motion.p>
        </div>

        {/* 3 Active Preview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <AnimatePresence mode="popLayout">
            {displayAgents.map((agent, idx) => {
              const Icon = agent.icon;
              const isLead = idx === 0;
              return (
                <motion.div
                  key={agent.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4, delay: idx * 0.1, ease: 'easeOut' }}
                  className={`bg-white rounded-3xl p-8 border ${isLead
                    ? 'border-[#F5C518] ring-2 ring-[#F5C518]/30 shadow-md'
                    : 'border-neutral-200/80 shadow-xs'
                    } flex flex-col justify-between hover:shadow-md transition-all`}
                >
                  <div>
                    {/* Icon & Category Header */}
                    <div className="flex items-center gap-3.5 mb-6">
                      <div className="w-10 h-10 rounded-2xl bg-[#F5C518]/15 border border-[#F5C518]/40 text-black flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 stroke-[2]" />
                      </div>
                      <div>
                        <span className="block text-[10px] sm:text-[11px] font-bold text-neutral-500 tracking-wider uppercase">
                          {agent.category}
                        </span>
                        <h3 className="text-lg sm:text-xl font-bold text-[#0A0A0A] tracking-tight">
                          {agent.name}
                        </h3>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed mb-6">
                      {agent.description}
                    </p>
                  </div>

                  {/* CTA Action - Brand Yellow Button */}
                  <button
                    type="button"
                    onClick={() => onBookCallClick?.(`AI Agent: ${agent.name}`)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F5C518] hover:bg-[#E5B70E] text-black font-bold text-xs shadow-xs transition-all hover:-translate-y-0.5 group self-start cursor-pointer"
                  >
                    <span>Explore agent</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </button>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Bottom Tab Pill Selector (All 10 Agents) */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
          className="p-2 sm:p-3 bg-[#FAFAF8] rounded-2xl border border-neutral-200/80 flex overflow-x-auto no-scrollbar sm:flex-wrap items-center justify-start sm:justify-center gap-2 -mx-2 px-3 sm:mx-0"
        >
          {agents.map((agent) => {
            const Icon = agent.icon;
            const isSelected = agent.id === activeAgentId;
            return (
              <button
                key={agent.id}
                type="button"
                onClick={() => setActiveAgentId(agent.id)}
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-medium transition-all flex-shrink-0 cursor-pointer ${isSelected
                  ? 'bg-[#F5C518] text-black font-extrabold shadow-xs border border-[#F5C518]'
                  : 'text-neutral-700 hover:text-neutral-950 hover:bg-neutral-200/60'
                  }`}
              >
                <Icon
                  className={`w-3.5 h-3.5 ${isSelected ? 'text-black stroke-[2.5]' : 'text-neutral-500'}`}
                />
                <span className="whitespace-nowrap">{agent.name}</span>
              </button>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
