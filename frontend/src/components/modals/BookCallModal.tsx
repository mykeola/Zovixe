'use client';

import React, { useState, useEffect } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { apiClient } from '@/lib/api-client';
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowRight,
  ArrowLeft,
  Building2,
  Layers,
  Sparkles,
  Zap,
  Globe,
  Clock,
  DollarSign,
  ShieldCheck,
  Send,
} from 'lucide-react';
import { getAttributionContext } from '@/lib/attribution';

interface BookCallModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
}

export const BookCallModal: React.FC<BookCallModalProps> = ({
  isOpen,
  onClose,
  initialService,
}) => {
  // Step navigation (1: Contact, 2: Company/Scale, 3: Bottlenecks/Stack, 4: Budget/ROI, 5: Success)
  const [step, setStep] = useState<number>(1);
  const [leadId, setLeadId] = useState<number | null>(null);

  // Step 1: Contact
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  // Step 2: Company & Scale
  const [company, setCompany] = useState('');
  const [website, setWebsite] = useState('');
  const [businessModel, setBusinessModel] = useState('B2B SaaS / Product');
  const [teamSize, setTeamSize] = useState('11 - 50');
  const [revenueRange, setRevenueRange] = useState('$500k - $2M');

  // Step 1: Service Interest
  const [serviceInterest, setServiceInterest] = useState<string>('AI Implementation Partner');

  useEffect(() => {
    if (initialService) {
      setServiceInterest(initialService);
    }
  }, [initialService, isOpen]);

  // Step 3: Operational Bottlenecks & Stack
  const [primaryBottleneck, setPrimaryBottleneck] = useState('AI Implementation & Autonomous Workflows');
  const [techStack, setTechStack] = useState<string[]>(['Next.js / React', 'Laravel / PHP']);
  const [message, setMessage] = useState('');

  // Step 4: Investment & Timelines
  const [budgetRange, setBudgetRange] = useState('$10,000 - $25,000');
  const [timeline, setTimeline] = useState('Within 30 Days');
  const [targetRoi, setTargetRoi] = useState('');

  // UI state
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [savedBanner, setSavedBanner] = useState<string | null>(null);

  // Tech stack options
  const techStackOptions = [
    'Next.js / React',
    'Laravel / PHP',
    'TypeScript',
    'Node.js',
    'Python / AI',
    'AWS / Cloud',
    'Tailwind CSS',
    'PostgreSQL / MySQL',
    'Shopify Headless',
    'HubSpot / CRM',
    'Zapier / Automation',
    'Figma',
  ];

  const resetForm = () => {
    setStep(1);
    setLeadId(null);
    setName('');
    setEmail('');
    setPhone('');
    setCompany('');
    setWebsite('');
    setBusinessModel('B2B SaaS / Product');
    setTeamSize('11 - 50');
    setRevenueRange('$500k - $2M');
    setServiceInterest('AI Implementation Partner');
    setPrimaryBottleneck('AI Implementation & Autonomous Workflows');
    setTechStack(['Next.js / React', 'Laravel / PHP']);
    setMessage('');
    setBudgetRange('$10,000 - $25,000');
    setTimeline('Within 30 Days');
    setTargetRoi('');
    setIsLoading(false);
    setErrorMessage(null);
    setFieldErrors({});
    setSavedBanner(null);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const toggleTechStack = (tech: string) => {
    if (techStack.includes(tech)) {
      setTechStack(techStack.filter((t) => t !== tech));
    } else {
      setTechStack([...techStack, tech]);
    }
  };

  // STEP 1 SUBMISSION: Immediately records lead in MySQL to prevent drop-off loss
  const handleStep1Submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setFieldErrors({});

    if (!name.trim()) {
      setErrorMessage('Please provide your full name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorMessage('Please provide a valid work email address.');
      return;
    }

    setIsLoading(true);

    const attribution = getAttributionContext({
      conversionPoint: 'consultancy_qualification_modal',
      initialAction: 'Started Systems Audit Qualification (Step 1 Contact Captured)',
    });

    try {
      const res = await apiClient.submitLead({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim() || undefined,
        service_interest: serviceInterest,
        source: attribution.source,
        medium: attribution.medium,
        campaign: attribution.campaign,
        referrer_url: attribution.referrer_url,
        landing_page: attribution.landing_page,
        conversion_point: attribution.conversion_point,
        initial_action: attribution.initial_action,
      });

      if (res.success && res.data?.id) {
        setLeadId(res.data.id);
        setSavedBanner('Contact details registered in database.');
        setStep(2);
      } else {
        setErrorMessage(res.message || 'Unable to record your details. Please check your inputs.');
        if (res.errors) setFieldErrors(res.errors);
      }
    } catch {
      setErrorMessage('A network error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // STEP 2 SUBMISSION: Progressively updates company profile
  const handleStep2Submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!leadId) {
      setStep(1);
      return;
    }

    setIsLoading(true);

    try {
      const res = await apiClient.qualifyLead(leadId, {
        company: company.trim() || undefined,
        website: website.trim() || undefined,
        business_model: businessModel,
        team_size: teamSize,
        revenue_range: revenueRange,
        qualification_step: 2,
        landing_page: typeof window !== 'undefined' ? window.location.pathname : '/',
      });

      if (res.success) {
        setSavedBanner('Company profile saved.');
        setStep(3);
      } else {
        setErrorMessage(res.message || 'Failed to save company details.');
      }
    } catch {
      setErrorMessage('Failed to save company profile.');
    } finally {
      setIsLoading(false);
    }
  };

  // STEP 3 SUBMISSION: Progressively updates bottlenecks & stack
  const handleStep3Submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!leadId) {
      setStep(1);
      return;
    }

    setIsLoading(true);

    try {
      const res = await apiClient.qualifyLead(leadId, {
        primary_bottleneck: primaryBottleneck,
        tech_stack: techStack,
        message: message.trim() || undefined,
        qualification_step: 3,
        landing_page: typeof window !== 'undefined' ? window.location.pathname : '/',
      });

      if (res.success) {
        setSavedBanner('Systems challenges recorded.');
        setStep(4);
      } else {
        setErrorMessage(res.message || 'Failed to update system challenges.');
      }
    } catch {
      setErrorMessage('Failed to save challenges.');
    } finally {
      setIsLoading(false);
    }
  };

  // STEP 4 FINAL SUBMISSION: Finalizes qualification
  const handleStep4Submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!leadId) {
      setStep(1);
      return;
    }

    setIsLoading(true);

    try {
      const res = await apiClient.qualifyLead(leadId, {
        budget_range: budgetRange,
        timeline: timeline,
        target_roi: targetRoi.trim() || undefined,
        qualification_step: 4,
        is_completed: true,
        landing_page: typeof window !== 'undefined' ? window.location.pathname : '/',
      });

      if (res.success) {
        setStep(5); // Success state
      } else {
        setErrorMessage(res.message || 'Failed to finalize your qualification.');
      }
    } catch {
      setErrorMessage('Unable to finalize qualification.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      className="max-w-2xl bg-[#FAFAF8] text-neutral-900 border border-neutral-300"
      title={step < 5 ? undefined : undefined}
    >
      {/* Funnel Progress Indicator */}
      {step < 5 && (
        <div className="mb-6">
          <div className="flex items-center justify-between text-xs font-semibold text-neutral-500 mb-2">
            <span className="uppercase tracking-wider text-[11px] text-neutral-800 font-bold flex items-center gap-2">
              <img
                src="/images/zovixe-icon.webp"
                alt="Zovixe"
                width={16}
                height={16}
                className="w-4 h-4 rounded object-contain flex-shrink-0"
              />
              Consultancy Qualification Funnel
            </span>
            <span className="font-mono text-neutral-700 bg-neutral-200/70 px-2.5 py-0.5 rounded-full text-[11px]">
              Step {step} of 4
            </span>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {[
              { num: 1, label: 'Identity' },
              { num: 2, label: 'Company' },
              { num: 3, label: 'Bottlenecks' },
              { num: 4, label: 'Investment' },
            ].map((s) => (
              <div key={s.num} className="space-y-1">
                <div
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    s.num <= step ? 'bg-[#0A0A0A]' : 'bg-neutral-200'
                  }`}
                />
                <span
                  className={`text-[10px] font-medium hidden sm:block truncate ${
                    s.num === step
                      ? 'text-black font-bold'
                      : s.num < step
                      ? 'text-neutral-600'
                      : 'text-neutral-400'
                  }`}
                >
                  {s.label}
                </span>
              </div>
            ))}
          </div>

          {/* Auto-save dropoff reassurance pill */}
          <div className="mt-3 flex items-center justify-between bg-emerald-50 border border-emerald-200/80 px-3 py-1.5 rounded-xl text-[11px] text-emerald-800">
            <span className="flex items-center gap-1.5 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              {step === 1
                ? 'Your progress will automatically save as you proceed.'
                : 'Contact details saved to database. No progress will be lost.'}
            </span>
            <span className="text-[10px] font-mono text-emerald-700 font-bold hidden sm:inline">
              Auto-Sync
            </span>
          </div>
        </div>
      )}

      {/* Global Error Banner */}
      {errorMessage && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl flex items-start gap-2.5 text-xs text-red-700">
          <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
          <p className="font-medium">{errorMessage}</p>
        </div>
      )}

      {/* ========================================================
          STEP 1: Contact Information (Crucial Drop-Off Capture)
         ======================================================== */}
      {step === 1 && (
        <form onSubmit={handleStep1Submit} className="space-y-4">
          <div>
            <h3 className="text-xl font-extrabold text-neutral-900 tracking-tight">
              Start Your Systems Audit
            </h3>
            <p className="text-xs text-neutral-600 mt-1">
              Enter your direct contact information. Once you click next, your inquiry is securely saved so our strategy team can reach out even if you get interrupted.
            </p>
          </div>

          <div className="space-y-3.5 pt-2">
            <div>
              <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Alex Morgan"
                className="w-full px-4 py-3 rounded-2xl border border-neutral-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition"
              />
              {fieldErrors.name && (
                <p className="text-xs text-red-600 mt-1">{fieldErrors.name[0]}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
                Work Email Address <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@company.com"
                className="w-full px-4 py-3 rounded-2xl border border-neutral-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition"
              />
              {fieldErrors.email && (
                <p className="text-xs text-red-600 mt-1">{fieldErrors.email[0]}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5 flex items-center justify-between">
                <span>Direct Phone / WhatsApp</span>
                <span className="text-[10px] text-neutral-500 font-normal lowercase">(for SMS schedule reminders)</span>
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 (555) 019-2834"
                className="w-full px-4 py-3 rounded-2xl border border-neutral-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition"
              />
            </div>

            <div className="sm:col-span-2 pt-1">
              <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5 flex items-center justify-between">
                <span>Primary Service Required</span>
                <span className="text-[10px] text-neutral-500 font-normal lowercase">(select core offering)</span>
              </label>
              <div className="flex flex-wrap gap-1.5">
                {[
                  'AI Implementation Partner',
                  'AI Consulting Partner',
                  'Enterprise AI Implementation',
                  'Forward Deployed Engineering',
                  'Startup Accelerator',
                ].map((service) => {
                  const isSelected = serviceInterest === service;
                  return (
                    <button
                      key={service}
                      type="button"
                      onClick={() => {
                        setServiceInterest(service);
                        setPrimaryBottleneck(service);
                      }}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-black text-white border-black shadow-xs font-bold'
                          : 'bg-white text-neutral-700 border-neutral-300 hover:border-black'
                      }`}
                    >
                      {isSelected ? '✓ ' : ''}
                      {service}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-neutral-200 flex items-center justify-between">
            <span className="text-[11px] text-neutral-500">
              Zero spam. Strictly confidential NDA terms.
            </span>
            <Button
              type="submit"
              disabled={isLoading}
              variant="yellow"
              className="px-6 py-3 text-xs font-bold cursor-pointer"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin mr-1.5" />
                  Saving Contact...
                </>
              ) : (
                <>
                  Save & Continue
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </>
              )}
            </Button>
          </div>
        </form>
      )}

      {/* ========================================================
          STEP 2: Company Profile & Operational Scale
         ======================================================== */}
      {step === 2 && (
        <form onSubmit={handleStep2Submit} className="space-y-4">
          <div>
            <h3 className="text-xl font-extrabold text-neutral-900 tracking-tight flex items-center gap-2">
              <Building2 className="w-5 h-5 text-neutral-800" />
              Company Profile & Scale
            </h3>
            <p className="text-xs text-neutral-600 mt-1">
              Help us evaluate your organization's architectural and operational context.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div>
              <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
                Company / Organization
              </label>
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Acme Innovations"
                className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
                Website or Product Link
              </label>
              <input
                type="text"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                placeholder="https://acme.com"
                className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition"
              />
            </div>
          </div>

          {/* Business Model */}
          <div>
            <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
              Primary Business Model
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {[
                'B2B SaaS / Product',
                'Consulting / Agency',
                'E-Commerce & Retail',
                'Enterprise / B2B',
                'Venture Startup',
                'Other Industry',
              ].map((model) => (
                <button
                  key={model}
                  type="button"
                  onClick={() => setBusinessModel(model)}
                  className={`p-2.5 rounded-xl text-xs font-semibold border text-left transition-all ${
                    businessModel === model
                      ? 'bg-black text-white border-black shadow-sm'
                      : 'bg-white text-neutral-700 border-neutral-300 hover:border-black'
                  }`}
                >
                  {model}
                </button>
              ))}
            </div>
          </div>

          {/* Team Size */}
          <div>
            <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
              Current Team Size
            </label>
            <div className="grid grid-cols-4 gap-2">
              {['1 - 10', '11 - 50', '51 - 200', '200+'].map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setTeamSize(size)}
                  className={`py-2 px-3 rounded-xl text-xs font-semibold border text-center transition-all ${
                    teamSize === size
                      ? 'bg-black text-white border-black'
                      : 'bg-white text-neutral-700 border-neutral-300 hover:border-black'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Revenue Range */}
          <div>
            <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
              Approximate Annual Revenue
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {['< $250k', '$250k - $1M', '$1M - $5M', '$5M+'].map((rev) => (
                <button
                  key={rev}
                  type="button"
                  onClick={() => setRevenueRange(rev)}
                  className={`py-2 px-2.5 rounded-xl text-xs font-semibold border text-center transition-all ${
                    revenueRange === rev
                      ? 'bg-black text-white border-black'
                      : 'bg-white text-neutral-700 border-neutral-300 hover:border-black'
                  }`}
                >
                  {rev}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-neutral-200 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-600 hover:text-black cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back
            </button>
            <Button
              type="submit"
              disabled={isLoading}
              variant="yellow"
              className="px-6 py-3 text-xs font-bold cursor-pointer"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin mr-1.5" />
                  Saving...
                </>
              ) : (
                <>
                  Continue to Systems Bottlenecks
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </>
              )}
            </Button>
          </div>
        </form>
      )}

      {/* ========================================================
          STEP 3: Systems Architecture & Operational Bottlenecks
         ======================================================== */}
      {step === 3 && (
        <form onSubmit={handleStep3Submit} className="space-y-4">
          <div>
            <h3 className="text-xl font-extrabold text-neutral-900 tracking-tight flex items-center gap-2">
              <Layers className="w-5 h-5 text-neutral-800" />
              Core Bottlenecks & Infrastructure
            </h3>
            <p className="text-xs text-neutral-600 mt-1">
              Select the principal technical challenge or system friction holding back your growth.
            </p>
          </div>

          {/* Primary Bottleneck Selector */}
          <div>
            <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
              Primary Bottleneck
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                { title: 'AI Implementation & Autonomous Workflows', desc: 'Manual processes causing churn, sales drop-off, and high operational overhead.' },
                { title: 'AI Consulting & Systems Architecture', desc: 'Diagnosing bottlenecks and structuring scalable multi-agent blueprints.' },
                { title: 'Enterprise AI & Private Infrastructure', desc: 'Isolated LLM pipelines, air-gapped retrieval, and enterprise compliance.' },
                { title: 'Forward Deployed Engineering', desc: 'Dedicated engineers embedded to automate operations and deploy integrations.' },
                { title: 'Startup Acceleration & Rapid Scaling', desc: '0-to-1 automated foundation and modular MVP acceleration for venture teams.' },
              ].map((item) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setPrimaryBottleneck(item.title)}
                  className={`p-3 rounded-2xl text-left border transition-all ${
                    primaryBottleneck === item.title
                      ? 'bg-black text-white border-black shadow-md'
                      : 'bg-white text-neutral-800 border-neutral-300 hover:border-black'
                  }`}
                >
                  <p className="text-xs font-bold">{item.title}</p>
                  <p
                    className={`text-[11px] mt-1 leading-snug ${
                      primaryBottleneck === item.title ? 'text-neutral-300' : 'text-neutral-500'
                    }`}
                  >
                    {item.desc}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Tech Stack Multi-Select */}
          <div>
            <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5 flex items-center justify-between">
              <span>Current Technology Stack</span>
              <span className="text-[10px] text-neutral-500 font-normal lowercase">(select all that apply)</span>
            </label>
            <div className="flex flex-wrap gap-1.5">
              {techStackOptions.map((tech) => {
                const isSelected = techStack.includes(tech);
                return (
                  <button
                    key={tech}
                    type="button"
                    onClick={() => toggleTechStack(tech)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                      isSelected
                        ? 'bg-[#F5C518] text-black border-[#F5C518] font-bold shadow-xs'
                        : 'bg-white text-neutral-700 border-neutral-300 hover:border-neutral-500'
                    }`}
                  >
                    {isSelected ? '✓ ' : '+ '}
                    {tech}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Brief Description */}
          <div>
            <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
              Tell us briefly what is broken or slowing down your business
            </label>
            <textarea
              rows={2}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="e.g. Onboarding our clients takes 5 hours of manual work, or our website doesn't reflect our enterprise capabilities."
              className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition resize-none"
            />
          </div>

          <div className="pt-4 border-t border-neutral-200 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-600 hover:text-black cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back
            </button>
            <Button
              type="submit"
              disabled={isLoading}
              variant="yellow"
              className="px-6 py-3 text-xs font-bold cursor-pointer"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin mr-1.5" />
                  Saving...
                </>
              ) : (
                <>
                  Continue to Budget & Timelines
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </>
              )}
            </Button>
          </div>
        </form>
      )}

      {/* ========================================================
          STEP 4: Investment, Timeline & 90-Day Target ROI
         ======================================================== */}
      {step === 4 && (
        <form onSubmit={handleStep4Submit} className="space-y-4">
          <div>
            <h3 className="text-xl font-extrabold text-neutral-900 tracking-tight flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-neutral-800" />
              Budget Calibration & ROI Goals
            </h3>
            <p className="text-xs text-neutral-600 mt-1">
              Ensure engineering bandwidth and scope alignment for high-impact execution.
            </p>
          </div>

          {/* Budget Range */}
          <div>
            <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
              Anticipated Implementation Budget
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                { range: '$5,000 - $10,000', label: 'Starter Sprint / Audit & Architecture Strategy' },
                { range: '$10,000 - $25,000', label: 'Core Platform Build or Automation System' },
                { range: '$25,000 - $50,000', label: 'Full Digital Transformation & Custom Suite' },
                { range: '$50,000+', label: 'Enterprise Infrastructure & Retainer SLA' },
              ].map((tier) => (
                <button
                  key={tier.range}
                  type="button"
                  onClick={() => setBudgetRange(tier.range)}
                  className={`p-3 rounded-2xl text-left border transition-all ${
                    budgetRange === tier.range
                      ? 'bg-black text-white border-black shadow-md'
                      : 'bg-white text-neutral-800 border-neutral-300 hover:border-black'
                  }`}
                >
                  <p className="text-xs font-bold">{tier.range}</p>
                  <p
                    className={`text-[11px] mt-0.5 leading-snug ${
                      budgetRange === tier.range ? 'text-neutral-300' : 'text-neutral-500'
                    }`}
                  >
                    {tier.label}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div>
            <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
              Target Kickoff Timeline
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {['Immediately (7-14 Days)', 'Within 30 Days', '1 - 3 Months', 'Exploring Options'].map(
                (time) => (
                  <button
                    key={time}
                    type="button"
                    onClick={() => setTimeline(time)}
                    className={`py-2 px-2 rounded-xl text-xs font-semibold border text-center transition-all ${
                      timeline === time
                        ? 'bg-black text-white border-black'
                        : 'bg-white text-neutral-700 border-neutral-300 hover:border-black'
                    }`}
                  >
                    {time}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Target ROI */}
          <div>
            <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
              What does a 10x ROI outcome look like for you in 90 days?
            </label>
            <input
              type="text"
              value={targetRoi}
              onChange={(e) => setTargetRoi(e.target.value)}
              placeholder="e.g. Reduce client onboarding churn by 40%, or launch high-converting MVP"
              className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition"
            />
          </div>

          <div className="pt-4 border-t border-neutral-200 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setStep(3)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-600 hover:text-black cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back
            </button>
            <Button
              type="submit"
              disabled={isLoading}
              variant="yellow"
              className="px-6 py-3 text-xs font-bold cursor-pointer"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin mr-1.5" />
                  Qualifying Consultation...
                </>
              ) : (
                <>
                  Confirm Consultation Request
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </>
              )}
            </Button>
          </div>
        </form>
      )}

      {/* ========================================================
          STEP 5: Fully Qualified Success Screen
         ======================================================== */}
      {step === 5 && (
        <div className="py-6 text-center space-y-4">
          <div className="w-16 h-16 bg-[#F5C518]/20 text-neutral-950 rounded-full flex items-center justify-center mx-auto border-2 border-[#F5C518]">
            <CheckCircle2 className="w-8 h-8 text-neutral-900" />
          </div>

          <div>
            <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold border border-emerald-300 uppercase tracking-wider">
              Application Fully Qualified
            </span>
            <h4 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 mt-2">
              You're all set, {name}!
            </h4>
            <p className="text-neutral-600 text-xs sm:text-sm max-w-md mx-auto mt-2 leading-relaxed">
              Thank you for sharing your architecture goals. Your scope for{' '}
              <span className="font-bold text-black">{company || 'your brand'}</span> has been fully registered in the Zovixe Studio pipeline.
            </p>
          </div>

          {/* What happens next */}
          <div className="p-4 bg-white rounded-2xl border border-neutral-200 text-left max-w-md mx-auto space-y-3 shadow-xs">
            <p className="text-[11px] font-bold text-neutral-500 uppercase tracking-wider">
              What Happens Next:
            </p>
            <div className="space-y-2 text-xs text-neutral-700">
              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-neutral-900 text-[#F5C518] text-[11px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                  1
                </span>
                <p>
                  <strong>Systems Audit & Review:</strong> Our Lead Architect reviews your tech stack and bottleneck profile.
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-neutral-900 text-[#F5C518] text-[11px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                  2
                </span>
                <p>
                  <strong>Direct Calendar Link:</strong> An invitation has been dispatched to{' '}
                  <span className="font-mono text-neutral-900 font-semibold">{email}</span>.
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-neutral-900 text-[#F5C518] text-[11px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                  3
                </span>
                <p>
                  <strong>Actionable Strategy Session:</strong> 30 minutes focused on solving your technical bottlenecks.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-3">
            <Button
              variant="dark"
              showArrow={false}
              onClick={handleClose}
              className="w-full max-w-md mx-auto py-3 text-xs font-bold"
            >
              Return to Zovixe Digital Studio
            </Button>
          </div>
        </div>
      )}
    </Modal>
  );
};
