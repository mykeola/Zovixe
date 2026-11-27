'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  CheckCircle2,
  Copy,
  FileText,
  Loader2,
  Mail,
  Play,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { SectionDivider } from '@/components/ui/SectionDivider';
import { SandboxCheckItem, SandboxConfig } from '@/types/teardown';

type OutputTab = 'json' | 'flags' | 'draft' | 'audit';
type PipelinePhase = 'idle' | 'running' | 'completed';

interface LivePipelineSandboxSectionProps {
  config: SandboxConfig;
}

export const LivePipelineSandboxSection: React.FC<LivePipelineSandboxSectionProps> = ({
  config,
}) => {
  const [selectedPacketIdx, setSelectedPacketIdx] = useState<number>(0);
  const [phase, setPhase] = useState<PipelinePhase>('idle');
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<OutputTab>('json');
  const [copied, setCopied] = useState<boolean>(false);

  const timersRef = useRef<number[]>([]);

  const packet = config.packets[selectedPacketIdx] ?? config.packets[0];

  const clearScheduledTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => {
      clearScheduledTimers();
    };
  }, []);

  const handleSelectPacket = (idx: number) => {
    clearScheduledTimers();
    setSelectedPacketIdx(idx);
    setPhase('idle');
    setStepIndex(0);
    setActiveTab('json');
    setCopied(false);
  };

  const handleRunSandbox = () => {
    clearScheduledTimers();
    setPhase('running');
    setStepIndex(0);
    setCopied(false);

    const t1 = window.setTimeout(() => setStepIndex(1), 320);
    const t2 = window.setTimeout(() => setStepIndex(2), 680);
    const t3 = window.setTimeout(() => {
      setPhase('completed');
    }, 1050);

    timersRef.current = [t1, t2, t3];
  };

  const handleReset = () => {
    clearScheduledTimers();
    setPhase('idle');
    setStepIndex(0);
    setCopied(false);
  };

  const handleCopyPayload = async () => {
    const payloadObject: Record<string, unknown> = {
      ...packet.structuredFields,
      [packet.checksHeading]: packet.checks.map(
        (check) => `[${check.tag}] ${check.message}`
      ),
    };

    if (packet.nextActionLabel && packet.nextAction) {
      payloadObject[packet.nextActionLabel] = packet.nextAction;
    }

    try {
      await navigator.clipboard.writeText(JSON.stringify(payloadObject, null, 2));
      setCopied(true);
      const t = window.setTimeout(() => setCopied(false), 1800);
      timersRef.current.push(t);
    } catch {
      // Clipboard unavailable in restricted browser contexts
    }
  };

  const getBadgeStyle = (check: SandboxCheckItem) => {
    if (check.severity === 'block') {
      return 'bg-red-500/15 text-red-300 border-red-500/35';
    }
    if (check.severity === 'warn') {
      return 'bg-amber-400/15 text-amber-300 border-amber-400/35';
    }
    return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35';
  };

  const warnOrBlockCount = packet.checks.filter((c) => c.severity !== 'pass').length;

  return (
    <section
      id="live-sandbox"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-12 bg-white border-y border-[#ECECE8] relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="max-w-2xl mb-8 sm:mb-10"
        >
          <SectionDivider label={config.badgeLabel} align="left" className="mb-3" />
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0A0A0A] leading-tight">
            {config.titlePrefix}{' '}
            <span className="italic font-serif text-[#E5B70E]">{config.titleAccent}</span>{' '}
            {config.titleSuffix}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-neutral-600 leading-relaxed">
            {config.subtitle}
          </p>
        </motion.div>

        {/* Controls Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-6">
          <div className="flex flex-wrap items-center gap-2.5">
            {config.packets.map((item, idx) => {
              const isSelected = idx === selectedPacketIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectPacket(idx)}
                  className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer text-left ${
                    isSelected
                      ? 'bg-[#0A0A0A] text-white border-[#0A0A0A] shadow-sm'
                      : 'bg-[#FAFAF8] text-neutral-700 border-[#ECECE8] hover:border-neutral-400'
                  }`}
                >
                  <span className="hidden sm:inline">{item.buttonLabel}</span>
                  <span className="sm:hidden">{item.shortLabel}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5">
            {phase === 'completed' && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-[#FAFAF8] border border-[#ECECE8] hover:border-black text-neutral-700 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            )}
            <button
              type="button"
              onClick={handleRunSandbox}
              disabled={phase === 'running'}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#F5C518] hover:bg-[#E5B70E] disabled:opacity-70 text-black font-bold text-xs sm:text-sm shadow-sm hover:shadow-md transition-all cursor-pointer flex-1 sm:flex-initial"
            >
              {phase === 'running' ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  {config.runningButtonLabel}
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-black" />
                  {config.runButtonLabel}
                </>
              )}
            </button>
          </div>
        </div>

        {/* Dual Sandbox Panes */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
          {/* Left Pane: Raw Submission */}
          <div className="min-w-0 rounded-3xl bg-[#FAFAF8] border border-[#ECECE8] p-5 sm:p-6 flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[#ECECE8]">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-700">
                <FileText className="w-4 h-4 text-[#E5B70E]" />
                {config.rawPaneTitle}
              </div>
              <span className="font-mono text-[11px] pl-3 border-l border-[#D6D6CE] text-neutral-500">
                {packet.sourceMeta}
              </span>
            </div>

            <pre className="font-mono text-xs sm:text-[13px] leading-relaxed text-neutral-800 whitespace-pre-wrap break-words bg-white rounded-2xl p-4 sm:p-5 border border-[#ECECE8] flex-1 overflow-x-auto">
              {packet.raw}
            </pre>
          </div>

          {/* Right Pane: Structured Output */}
          <div className="min-w-0 rounded-3xl bg-[#0A0A0A] text-white border border-[#1F1F1F] p-5 sm:p-6 flex flex-col shadow-xl">
            {/* Output Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-white/10">
              <div className="text-xs font-bold uppercase tracking-wider text-neutral-300">
                {config.outputPaneTitle}
              </div>
              <div className="flex items-center gap-3">
                {phase === 'completed' && (
                  <>
                    <button
                      type="button"
                      onClick={handleCopyPayload}
                      className="inline-flex items-center gap-1 font-mono text-[11px] text-neutral-300 hover:text-white transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-400" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          Copy JSON
                        </>
                      )}
                    </button>
                    <span className="h-3 w-px bg-white/15" aria-hidden="true" />
                  </>
                )}
                <span
                  className={`font-mono text-[11px] pl-2.5 border-l-2 ${
                    phase === 'completed'
                      ? 'text-emerald-300 border-emerald-400'
                      : phase === 'running'
                      ? 'text-[#F5C518] border-[#F5C518]'
                      : 'text-neutral-400 border-white/20'
                  }`}
                >
                  {phase === 'completed'
                    ? packet.executionTimeLabel
                    : phase === 'running'
                    ? 'Processing...'
                    : 'Ready'}
                </span>
              </div>
            </div>

            {/* Output Tabs when completed */}
            {phase === 'completed' && (
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-4 border-b border-white/10">
                {[
                  { id: 'json' as const, label: 'Structured JSON' },
                  {
                    id: 'flags' as const,
                    label:
                      warnOrBlockCount > 0
                        ? `Checks (${warnOrBlockCount} Actionable)`
                        : `Checks (${packet.checks.length} Passed)`,
                  },
                  { id: 'draft' as const, label: packet.draftTabLabel },
                  { id: 'audit' as const, label: 'Audit Trail' },
                ].map((tab, idx) => (
                  <React.Fragment key={tab.id}>
                    {idx > 0 && (
                      <span className="h-3 w-px bg-white/15" aria-hidden="true" />
                    )}
                    <button
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`pb-2.5 text-[11px] font-semibold border-b-2 -mb-px transition-colors cursor-pointer ${
                        activeTab === tab.id
                          ? 'border-[#F5C518] text-[#F5C518] font-bold'
                          : 'border-transparent text-neutral-400 hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  </React.Fragment>
                ))}
              </div>
            )}

            {/* Body */}
            <div className="flex-1 min-h-[260px] rounded-2xl bg-[#111111] border border-white/10 p-4 sm:p-5 overflow-x-auto">
              <AnimatePresence mode="wait">
                {phase === 'idle' && (
                  <motion.div
                    key="idle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="h-full flex flex-col items-center justify-center text-center py-8 px-4"
                  >
                    <div className="w-11 h-11 rounded-2xl bg-[#F5C518]/15 border border-[#F5C518]/30 text-[#F5C518] flex items-center justify-center mb-3">
                      <Play className="w-5 h-5" />
                    </div>
                    <p className="text-sm font-semibold text-white mb-1">
                      Pipeline Ready for {packet.shortLabel}
                    </p>
                    <p className="text-xs text-neutral-400 max-w-sm">
                      {config.idleDescription}
                    </p>
                  </motion.div>
                )}

                {phase === 'running' && (
                  <motion.div
                    key="running"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-3 py-4"
                  >
                    {config.pipelineSteps.map((label, idx) => {
                      const isDone = idx < stepIndex;
                      const isCurrent = idx === stepIndex;
                      return (
                        <div
                          key={label}
                          className={`flex items-center gap-3 p-3 rounded-xl border text-xs font-mono ${
                            isCurrent
                              ? 'bg-[#F5C518]/10 border-[#F5C518]/40 text-[#F5C518]'
                              : isDone
                              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                              : 'bg-white/5 border-white/10 text-neutral-500'
                          }`}
                        >
                          {isDone ? (
                            <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                          ) : isCurrent ? (
                            <Loader2 className="w-4 h-4 animate-spin flex-shrink-0" />
                          ) : (
                            <span className="w-4 h-4 rounded-full border border-neutral-600 flex-shrink-0" />
                          )}
                          <span>{label}</span>
                        </div>
                      );
                    })}
                  </motion.div>
                )}

                {phase === 'completed' && activeTab === 'json' && (
                  <motion.div
                    key="json"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4 font-mono text-xs leading-relaxed"
                  >
                    <pre className="whitespace-pre-wrap break-words text-neutral-200">
                      {JSON.stringify(packet.structuredFields, null, 2)}
                    </pre>

                    <div className="pt-3 border-t border-white/10 space-y-2">
                      <div className="text-[11px] uppercase tracking-wider text-neutral-400">
                        {packet.checksHeading}:
                      </div>
                      {packet.checks.map((check) => (
                        <div
                          key={check.id}
                          className={`px-3 py-2 rounded-xl border text-xs flex items-start gap-2 ${getBadgeStyle(
                            check
                          )}`}
                        >
                          <span className="font-bold flex-shrink-0">[{check.tag}]</span>
                          <span>{check.message}</span>
                        </div>
                      ))}
                    </div>

                    {packet.nextActionLabel && packet.nextAction && (
                      <div className="pt-3 border-t border-white/10 text-xs">
                        <span className="text-neutral-400">{packet.nextActionLabel}: </span>
                        <span className="text-[#F5C518] font-semibold">
                          &ldquo;{packet.nextAction}&rdquo;
                        </span>
                      </div>
                    )}
                  </motion.div>
                )}

                {phase === 'completed' && activeTab === 'flags' && (
                  <motion.div
                    key="flags"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="space-y-3"
                  >
                    {packet.checks.map((check) => (
                      <div
                        key={check.id}
                        className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-start gap-3"
                      >
                        <div className="mt-0.5 flex-shrink-0">
                          {check.severity === 'pass' ? (
                            <ShieldCheck className="w-4 h-4 text-emerald-400" />
                          ) : (
                            <ShieldAlert
                              className={`w-4 h-4 ${
                                check.severity === 'block' ? 'text-red-400' : 'text-amber-300'
                              }`}
                            />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <span
                              className={`font-mono text-[10px] font-bold px-1.5 py-0.5 border-l-2 ${getBadgeStyle(
                                check
                              )}`}
                            >
                              {check.tag}
                            </span>
                            <span className="h-3 w-px bg-white/15" aria-hidden="true" />
                            <span className="font-mono text-[11px] text-neutral-400 truncate">
                              {check.fieldRef}
                            </span>
                          </div>
                          <p className="text-xs text-neutral-200 leading-relaxed">
                            {check.message}
                          </p>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}

                {phase === 'completed' && activeTab === 'draft' && (
                  <motion.div
                    key="draft"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="space-y-3"
                  >
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#F5C518]">
                      <Mail className="w-4 h-4 flex-shrink-0" />
                      <span>Subject: {packet.draftSubject}</span>
                    </div>
                    <pre className="font-sans text-xs sm:text-[13px] leading-relaxed text-neutral-200 whitespace-pre-wrap bg-black/40 p-4 rounded-xl border border-white/10">
                      {packet.draftBody}
                    </pre>
                  </motion.div>
                )}

                {phase === 'completed' && activeTab === 'audit' && (
                  <motion.div
                    key="audit"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="space-y-2.5 font-mono text-xs"
                  >
                    {packet.auditTrail.map((entry) => (
                      <div
                        key={entry.timestamp}
                        className="p-3 rounded-xl bg-white/5 border border-white/10 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3"
                      >
                        <span className="text-[#F5C518] font-bold flex-shrink-0">
                          {entry.timestamp}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-white/10 text-neutral-200 text-[10px] font-bold w-fit flex-shrink-0">
                          {entry.stage}
                        </span>
                        <span className="text-neutral-300">{entry.detail}</span>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
