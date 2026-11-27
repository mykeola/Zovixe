'use client';

import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Sparkles, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { SectionDivider } from '@/components/ui/SectionDivider';
import { RoiCalculatorConfig } from '@/types/teardown';

interface RoiCalculatorSectionProps {
  config: RoiCalculatorConfig;
  onAuditRequest?: (summaryContext: string) => void;
}

type CurrencyCode = 'GBP' | 'USD';

export const RoiCalculatorSection: React.FC<RoiCalculatorSectionProps> = ({
  config,
  onAuditRequest,
}) => {
  const [volume, setVolume] = useState<number>(config.volumeSlider.defaultValue);
  const [hours, setHours] = useState<number>(config.hoursSlider.defaultValue);
  const [rate, setRate] = useState<number>(config.rateSlider.defaultValue);
  const [currency, setCurrency] = useState<CurrencyCode>('GBP');
  const [activePresetId, setActivePresetId] = useState<string>(config.presets[1]?.id ?? 'custom');

  const currencySymbol = currency === 'GBP' ? '£' : '$';

  const metrics = useMemo(() => {
    const savedPerItem = Math.max(0, hours - config.automatedHours);
    const annualHours = Math.round(volume * 12 * savedPerItem);
    const annualValue = Math.round(annualHours * rate);
    const monthlyValue = Math.round(annualValue / 12);
    const auditCost = currency === 'GBP' ? 790 : 999;
    const paybackDays =
      monthlyValue > 0
        ? Math.max(config.minPaybackDays, auditCost / (monthlyValue / 22)).toFixed(1)
        : '—';
    const reductionPct =
      hours > 0 ? Math.min(99, Math.round((savedPerItem / hours) * 100)) : 0;

    return {
      annualHours,
      annualValue,
      monthlyValue,
      paybackDays,
      reductionPct,
      automatedBarWidthPct: Math.max(
        4,
        Math.min(25, (config.automatedHours / Math.max(hours, 0.5)) * 100)
      ),
    };
  }, [volume, hours, rate, currency, config.automatedHours, config.minPaybackDays]);

  const applyPreset = (presetId: string) => {
    const preset = config.presets.find((item) => item.id === presetId);
    if (!preset) return;
    setActivePresetId(preset.id);
    setVolume(preset.volume);
    setHours(preset.hours);
    setRate(preset.rate);
  };

  const handleSliderChange = (setter: (val: number) => void, value: number) => {
    setActivePresetId('custom');
    setter(value);
  };

  return (
    <section
      id="roi-calculator"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-12 bg-[#FAFAF8] relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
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

          {/* Currency Toggle */}
          <div className="inline-flex self-start lg:self-auto items-center border-b border-[#ECECE8] gap-1">
            {(['GBP', 'USD'] as const).map((code, idx) => (
              <React.Fragment key={code}>
                {idx > 0 && <span className="h-3.5 w-px bg-[#D6D6CE]" aria-hidden="true" />}
                <button
                  type="button"
                  onClick={() => setCurrency(code)}
                  className={`px-3 py-1.5 text-xs font-bold border-b-2 -mb-px transition-colors cursor-pointer ${
                    currency === code
                      ? 'border-[#0A0A0A] text-[#0A0A0A]'
                      : 'border-transparent text-neutral-500 hover:text-black'
                  }`}
                >
                  {code === 'GBP' ? '£ GBP' : '$ USD'}
                </button>
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Firm Size Quick Presets */}
        <div className="flex flex-wrap items-center gap-2.5 mb-8">
          <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mr-1">
            Quick Profiles:
          </span>
          {config.presets.map((preset) => {
            const isActive = activePresetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyPreset(preset.id)}
                className={`px-4 py-2 rounded-2xl text-left border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#F5C518]/20 border-[#F5C518] text-black shadow-2xs'
                    : 'bg-white border-[#ECECE8] hover:border-neutral-300 text-neutral-700'
                }`}
              >
                <div className="text-xs font-bold">{preset.label}</div>
                <div className="font-mono text-[11px] text-neutral-500">
                  {preset.sublabelTemplate.replace('{currency}', currencySymbol)}
                </div>
              </button>
            );
          })}
        </div>

        {/* Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left: Sliders Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 bg-white border border-[#ECECE8] rounded-3xl p-6 sm:p-8 shadow-card flex flex-col justify-between gap-7"
          >
            <div className="space-y-7">
              {/* Volume Slider */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <label
                    htmlFor="roi-volume"
                    className="text-xs sm:text-sm font-semibold text-[#0A0A0A]"
                  >
                    {config.volumeSlider.label}
                  </label>
                  <span className="font-mono text-xs sm:text-sm font-bold pb-0.5 border-b-2 border-[#F5C518] text-[#0A0A0A]">
                    {volume}{' '}
                    {volume === 1
                      ? config.volumeSlider.unitSingular
                      : config.volumeSlider.unitPlural}
                  </span>
                </div>
                <input
                  id="roi-volume"
                  type="range"
                  min={config.volumeSlider.min}
                  max={config.volumeSlider.max}
                  step={config.volumeSlider.step}
                  value={volume}
                  onChange={(e) => handleSliderChange(setVolume, Number(e.target.value))}
                  className="w-full h-2 rounded-full bg-neutral-200 accent-[#F5C518] cursor-pointer"
                />
                <div className="flex justify-between font-mono text-[11px] text-neutral-400 mt-1.5">
                  {config.volumeSlider.ticks.map((tick) => (
                    <span key={tick}>{tick}</span>
                  ))}
                </div>
              </div>

              {/* Hours Slider */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <label
                    htmlFor="roi-hours"
                    className="text-xs sm:text-sm font-semibold text-[#0A0A0A]"
                  >
                    {config.hoursSlider.label}
                  </label>
                  <span className="font-mono text-xs sm:text-sm font-bold pb-0.5 border-b-2 border-[#F5C518] text-[#0A0A0A]">
                    {hours.toFixed(1)} {config.hoursSlider.unitPlural}
                  </span>
                </div>
                <input
                  id="roi-hours"
                  type="range"
                  min={config.hoursSlider.min}
                  max={config.hoursSlider.max}
                  step={config.hoursSlider.step}
                  value={hours}
                  onChange={(e) => handleSliderChange(setHours, Number(e.target.value))}
                  className="w-full h-2 rounded-full bg-neutral-200 accent-[#F5C518] cursor-pointer"
                />
                <div className="flex justify-between font-mono text-[11px] text-neutral-400 mt-1.5">
                  {config.hoursSlider.ticks.map((tick) => (
                    <span key={tick}>{tick}</span>
                  ))}
                </div>
              </div>

              {/* Rate Slider */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <label
                    htmlFor="roi-rate"
                    className="text-xs sm:text-sm font-semibold text-[#0A0A0A]"
                  >
                    {config.rateSlider.labelPrefix} ({currencySymbol})
                  </label>
                  <span className="font-mono text-xs sm:text-sm font-bold pb-0.5 border-b-2 border-[#F5C518] text-[#0A0A0A]">
                    {currencySymbol}
                    {rate}/hr
                  </span>
                </div>
                <input
                  id="roi-rate"
                  type="range"
                  min={config.rateSlider.min}
                  max={config.rateSlider.max}
                  step={config.rateSlider.step}
                  value={rate}
                  onChange={(e) => handleSliderChange(setRate, Number(e.target.value))}
                  className="w-full h-2 rounded-full bg-neutral-200 accent-[#F5C518] cursor-pointer"
                />
                <div className="flex justify-between font-mono text-[11px] text-neutral-400 mt-1.5">
                  <span>
                    {currencySymbol}
                    {config.rateSlider.min}/hr
                  </span>
                  <span>
                    {currencySymbol}
                    {Math.round((config.rateSlider.min + config.rateSlider.max) / 2)}/hr
                  </span>
                  <span>
                    {currencySymbol}
                    {config.rateSlider.max}/hr
                  </span>
                </div>
              </div>
            </div>

            {/* Visual Time Comparison Bar */}
            <div className="pt-5 border-t border-[#ECECE8] space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold text-neutral-700">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#E5B70E]" />
                  Cycle Time Compression
                </span>
                <span className="font-mono text-emerald-700 font-bold">
                  {metrics.reductionPct}% reduction
                </span>
              </div>
              <div className="space-y-2">
                <div>
                  <div className="flex justify-between text-[11px] text-neutral-500 mb-1 font-mono">
                    <span>Manual Workflow</span>
                    <span>{hours.toFixed(1)} hrs</span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-red-100 overflow-hidden">
                    <div className="h-full w-full bg-red-400 rounded-full" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[11px] text-neutral-700 mb-1 font-mono font-semibold">
                    <span>Zovixe Pipeline</span>
                    <span>{config.automatedLabel}</span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-neutral-100 overflow-hidden">
                    <motion.div
                      animate={{ width: `${metrics.automatedBarWidthPct}%` }}
                      transition={{ duration: 0.35 }}
                      className="h-full bg-[#F5C518] rounded-full"
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Dark High-Contrast Output Panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-6 bg-[#0A0A0A] text-white rounded-3xl p-6 sm:p-8 border border-[#1F1F1F] shadow-2xl flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#F5C518]/12 blur-[90px] pointer-events-none rounded-full" />

            <div className="relative z-10 space-y-6">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/10">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F5C518]">
                  <TrendingUp className="w-4 h-4" />
                  Projected Practice Impact
                </span>
                <span className="font-mono text-[11px] pl-3 border-l border-white/15 text-neutral-300">
                  {volume * 12} {config.volumeSlider.unitPlural} / yr
                </span>
              </div>

              <div className="divide-y divide-white/10">
                <div className="pb-5">
                  <div className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                    Annual Billable Hours Recovered
                  </div>
                  <div className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mt-1 font-mono">
                    {metrics.annualHours.toLocaleString()}{' '}
                    <span className="text-[#F5C518] text-xl sm:text-2xl font-bold">hrs/yr</span>
                  </div>
                  <p className="text-xs text-neutral-400 mt-1">{config.hoursRecoveredSub}</p>
                </div>

                <div className="py-5">
                  <div className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                    {config.capacityLabel}
                  </div>
                  <div className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F5C518] mt-1 font-mono">
                    {currencySymbol}
                    {metrics.annualValue.toLocaleString()}/yr
                  </div>
                  <p className="text-xs text-neutral-300 mt-1">
                    {currencySymbol}
                    {metrics.monthlyValue.toLocaleString()}
                    {config.monthlyCapacitySubSuffix}
                  </p>
                </div>

                <div className="pt-5">
                  <div className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                    $999 Operations Audit Payback
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-emerald-400 mt-1 font-mono">
                    ~{metrics.paybackDays} Work Days
                  </div>
                  <p className="text-xs text-neutral-400 mt-1">
                    Audit fee is 100% credited toward full implementation
                  </p>
                </div>
              </div>
            </div>

            {onAuditRequest && (
              <div className="relative z-10 mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <span className="inline-flex items-center gap-1.5 text-xs text-neutral-300">
                  <Sparkles className="w-3.5 h-3.5 text-[#F5C518]" />
                  Lock in guaranteed hours-saved projections
                </span>
                <Button
                  type="button"
                  size="sm"
                  variant="yellow"
                  onClick={() =>
                    onAuditRequest(
                      `${config.auditServicePrefix} (${volume}/mo, ${metrics.annualHours.toLocaleString()} hrs/yr target)`
                    )
                  }
                  className="w-full sm:w-auto"
                >
                  Request Custom Audit
                </Button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
