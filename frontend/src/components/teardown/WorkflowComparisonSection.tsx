'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Pause,
  Play,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { SectionDivider } from '@/components/ui/SectionDivider';
import { MotionReveal } from '@/components/ui/MotionReveal';
import { WorkflowMode, WorkflowSectionConfig } from '@/types/teardown';

interface WorkflowComparisonSectionProps {
  config: WorkflowSectionConfig;
}

export const WorkflowComparisonSection: React.FC<WorkflowComparisonSectionProps> = ({
  config,
}) => {
  const [mode, setMode] = useState<WorkflowMode>('before');
  const [selectedStageIndex, setSelectedStageIndex] = useState<number>(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(false);
  const [isAutoToggling, setIsAutoToggling] = useState<boolean>(true);
  const [isHovering, setIsHovering] = useState<boolean>(false);

  const beforeMode = config.modes.before;
  const afterMode = config.modes.after;
  const activeData = config.modes[mode];
  const activeStage = activeData.steps[selectedStageIndex] ?? activeData.steps[0];

  useEffect(() => {
    if (!isAutoToggling || isHovering || isAutoPlaying) {
      return;
    }

    const modeIntervalId = window.setInterval(() => {
      setMode((prev) => (prev === 'before' ? 'after' : 'before'));
    }, 4500);

    return () => {
      window.clearInterval(modeIntervalId);
    };
  }, [isAutoToggling, isHovering, isAutoPlaying]);

  useEffect(() => {
    if (!isAutoPlaying) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setSelectedStageIndex((prev) => (prev + 1) % activeData.steps.length);
    }, 2600);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [isAutoPlaying, activeData.steps.length]);

  const handleModeChange = (nextMode: WorkflowMode) => {
    setMode(nextMode);
    setSelectedStageIndex(0);
    setIsAutoPlaying(false);
    setIsAutoToggling(false);
  };

  return (
    <section
      id="workflow-architecture"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-12 bg-white border-y border-[#ECECE8] relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header + Mode Toggle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="w-full max-w-2xl"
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

          {/* Animated Toggle Switch */}
          <div className="flex flex-col sm:items-end gap-2">
            <div
              role="tablist"
              aria-label="Workflow comparison mode"
              className="inline-flex flex-wrap sm:flex-nowrap w-full sm:w-auto bg-[#FAFAF8] border border-[#ECECE8] rounded-xl p-1 shadow-2xs gap-1 items-center"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'before'}
                onClick={() => handleModeChange('before')}
                className={`relative flex-1 sm:flex-initial px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  mode === 'before' ? 'text-red-700' : 'text-neutral-600 hover:text-black'
                }`}
              >
                {mode === 'before' && (
                  <motion.span
                    layoutId="workflow-mode-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-red-50 border border-red-200/80 shadow-2xs"
                  />
                )}
                <span className="relative z-10 flex items-center justify-center gap-1.5 whitespace-nowrap">
                  <AlertTriangle className="w-3.5 h-3.5 text-red-500" />
                  {beforeMode.toggleLabel}
                </span>
              </button>

              <span className="hidden sm:block h-4 w-px bg-[#DCDCD4]" aria-hidden="true" />

              <button
                type="button"
                role="tab"
                aria-selected={mode === 'after'}
                onClick={() => handleModeChange('after')}
                className={`relative flex-1 sm:flex-initial px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  mode === 'after' ? 'text-black' : 'text-neutral-600 hover:text-black'
                }`}
              >
                {mode === 'after' && (
                  <motion.span
                    layoutId="workflow-mode-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-[#F5C518] border border-[#E5B70E] shadow-xs"
                  />
                )}
                <span className="relative z-10 flex items-center justify-center gap-1.5 whitespace-nowrap">
                  <CheckCircle2 className="w-3.5 h-3.5 text-black" />
                  {afterMode.toggleLabel}
                </span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setIsAutoToggling((prev) => !prev)}
              className="inline-flex items-center gap-1.5 self-start sm:self-end font-mono text-[11px] text-neutral-500 hover:text-black transition-colors cursor-pointer"
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  isAutoToggling && !isHovering ? 'bg-[#F5C518] animate-pulse' : 'bg-neutral-300'
                }`}
              />
              <span>
                {isAutoToggling
                  ? isHovering
                    ? 'Auto-toggle paused while inspecting'
                    : 'Auto-toggling Before / After'
                  : 'Auto-toggle paused · Resume'}
              </span>
            </button>
          </div>
        </div>

        {/* 4 Interactive Stage Cards */}
        <MotionReveal delay={0.18} y={24} className="w-full flex justify-center mb-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={mode}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
            >
              {activeData.steps.map((stage, idx) => {
                const isSelected = idx === selectedStageIndex;
                return (
                  <motion.button
                    key={stage.id}
                    type="button"
                    onClick={() => {
                      setSelectedStageIndex(idx);
                      setIsAutoPlaying(false);
                      setIsAutoToggling(false);
                    }}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.38, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.99 }}
                    className={`text-left rounded-3xl p-6 border transition-all flex flex-col justify-between cursor-pointer relative overflow-hidden h-full ${
                      isSelected
                        ? stage.bad
                          ? 'bg-[#FAFAF8] border-red-400 ring-2 ring-red-200/70 shadow-md'
                          : 'bg-[#0A0A0A] text-white border-[#F5C518] ring-2 ring-[#F5C518]/35 shadow-xl'
                        : 'bg-[#FAFAF8] border-[#ECECE8] hover:border-neutral-300 shadow-card'
                    }`}
                  >
                    {/* Top indicator bar */}
                    <div
                      className={`absolute top-0 left-6 right-6 h-1 rounded-b-full transition-opacity ${
                        stage.bad ? 'bg-red-500' : 'bg-[#F5C518]'
                      } ${isSelected ? 'opacity-100' : 'opacity-35'}`}
                    />

                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span
                          className={`font-mono text-[11px] font-semibold tracking-wider ${
                            isSelected && !stage.bad ? 'text-[#F5C518]' : 'text-neutral-500'
                          }`}
                        >
                          {stage.step}
                        </span>
                        <span
                          className={`w-4 h-0.5 ${
                            isSelected
                              ? stage.bad
                                ? 'bg-red-500 animate-pulse'
                                : 'bg-[#F5C518] animate-pulse'
                              : 'bg-neutral-300'
                          }`}
                        />
                      </div>

                      <h3
                        className={`text-base sm:text-lg font-bold tracking-tight mb-2 ${
                          isSelected && !stage.bad ? 'text-white' : 'text-[#0A0A0A]'
                        }`}
                      >
                        {stage.title}
                      </h3>

                      <p
                        className={`text-xs sm:text-sm leading-relaxed mb-5 ${
                          isSelected && !stage.bad ? 'text-neutral-300' : 'text-neutral-600'
                        }`}
                      >
                        {stage.desc}
                      </p>
                    </div>

                    <div
                      className={`pt-3 border-t flex items-center justify-between gap-2 ${
                        isSelected && !stage.bad ? 'border-white/10' : 'border-black/5'
                      }`}
                    >
                      <span
                        className={`font-mono text-[11px] font-semibold pl-2.5 border-l-2 inline-flex items-center gap-1.5 ${
                          stage.bad
                            ? 'border-red-500 text-red-600'
                            : isSelected
                            ? 'border-[#F5C518] text-[#F5C518]'
                            : 'border-emerald-500 text-emerald-700'
                        }`}
                      >
                        <Clock className="w-3 h-3" />
                        {stage.metric}
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </MotionReveal>

        {/* Interactive Stage Inspector Panel */}
        <MotionReveal delay={0.24} y={20} className="w-full mb-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="rounded-3xl bg-[#FAFAF8] border border-[#ECECE8] p-5 sm:p-7"
            >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 mb-5 border-b border-[#ECECE8]">
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                    activeStage.bad
                      ? 'bg-red-50 text-red-600 border border-red-200/80'
                      : 'bg-[#F5C518]/20 text-black border border-[#F5C518]/50'
                  }`}
                >
                  {activeStage.bad ? (
                    <ShieldAlert className="w-5 h-5" />
                  ) : (
                    <ShieldCheck className="w-5 h-5" />
                  )}
                </div>
                <div>
                  <div className="font-mono text-[11px] text-neutral-500 uppercase tracking-wider">
                    Stage Telemetry Inspector · {activeStage.step}
                  </div>
                  <h4 className="text-base sm:text-lg font-bold text-[#0A0A0A]">
                    {activeStage.title}
                  </h4>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsAutoPlaying((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-white border border-[#ECECE8] hover:border-black text-neutral-800 transition-colors cursor-pointer"
                >
                  {isAutoPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5" />
                      Pause Walk
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" />
                      Auto-Walk Stages
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsAutoPlaying(false);
                    setSelectedStageIndex((prev) => (prev + 1) % activeData.steps.length);
                  }}
                  className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#0A0A0A] text-white hover:bg-neutral-800 transition-colors cursor-pointer"
                >
                  Next Stage
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="bg-white rounded-2xl p-4 border border-[#ECECE8]">
                <span className="block font-mono text-[11px] uppercase tracking-wider text-neutral-500 mb-2">
                  Inputs Received
                </span>
                <ul className="space-y-1.5">
                  {activeStage.inputs.map((item) => (
                    <li
                      key={item}
                      className="text-xs sm:text-sm text-neutral-800 flex items-center gap-2"
                    >
                      <span className="w-2.5 h-px bg-neutral-400 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-2xl p-4 border border-[#ECECE8]">
                <span className="block font-mono text-[11px] uppercase tracking-wider text-neutral-500 mb-2">
                  Artifacts Produced
                </span>
                <ul className="space-y-1.5">
                  {activeStage.outputs.map((item) => (
                    <li
                      key={item}
                      className="text-xs sm:text-sm text-neutral-800 flex items-center gap-2"
                    >
                      <span
                        className={`w-2.5 h-0.5 flex-shrink-0 ${
                          activeStage.bad ? 'bg-red-400' : 'bg-[#F5C518]'
                        }`}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-2xl p-4 border border-[#ECECE8] flex flex-col justify-between gap-3">
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-neutral-500 mb-1.5">
                    {activeStage.bad ? 'Failure Surface' : 'Architecture Guardrail'}
                  </span>
                  <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
                    {activeStage.systemNote}
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-neutral-900 pt-2 border-t border-neutral-100">
                  <UserCheck className="w-3.5 h-3.5 text-[#E5B70E]" />
                  <span>Owner: {activeStage.owner}</span>
                </div>
              </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </MotionReveal>

        {/* Summary Strip */}
        <div
          className={`rounded-2xl px-5 py-4 border flex flex-col md:flex-row md:items-center justify-between gap-3 transition-colors ${
            mode === 'before'
              ? 'bg-red-50/60 border-red-200/80 text-neutral-900'
              : 'bg-[#0A0A0A] border-[#1F1F1F] text-white'
          }`}
        >
          <div className="flex items-center gap-2.5 text-sm font-bold">
            <span
              className={`w-3.5 h-0.5 flex-shrink-0 ${
                mode === 'before' ? 'bg-red-500' : 'bg-[#F5C518]'
              }`}
            />
            <span>{activeData.summaryLead}</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            {activeData.summaryHighlights.map((item, idx) => (
              <React.Fragment key={item}>
                {idx > 0 && (
                  <span
                    className={`hidden sm:inline-block h-3 w-px ${
                      mode === 'before' ? 'bg-red-200' : 'bg-white/20'
                    }`}
                    aria-hidden="true"
                  />
                )}
                <span
                  className={`text-xs font-medium ${
                    mode === 'before' ? 'text-neutral-700' : 'text-neutral-300'
                  }`}
                >
                  {item}
                </span>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
