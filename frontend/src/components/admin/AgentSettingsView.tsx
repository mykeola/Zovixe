'use client';

import React, { useState, useEffect } from 'react';
import { apiClient } from '@/lib/api-client';
import {
  Bot,
  Key,
  Cpu,
  Zap,
  CheckCircle2,
  AlertCircle,
  Loader2,
  RefreshCw,
  Send,
  Layers,
  Sparkles,
  Sliders,
  ShieldCheck,
  ExternalLink,
} from 'lucide-react';

interface ProviderConfig {
  provider: string;
  model: string;
  base_url?: string | null;
  temperature: number;
  is_active: boolean;
  is_fallback: boolean;
  has_key: boolean;
  api_key_masked?: string | null;
}

export function AgentSettingsView() {
  const [providers, setProviders] = useState<ProviderConfig[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [saveStatus, setSaveStatus] = useState<{ [key: string]: string }>({});
  const [testResults, setTestResults] = useState<{ [key: string]: { success: boolean; message: string; latency_ms?: number } }>({});
  const [testingProvider, setTestingProvider] = useState<string | null>(null);

  // Form states for Gemini and OpenRouter
  const [geminiKey, setGeminiKey] = useState('');
  const [geminiModel, setGeminiModel] = useState('gemini-1.5-flash');
  const [openRouterKey, setOpenRouterKey] = useState('');
  const [openRouterModel, setOpenRouterModel] = useState('anthropic/claude-3.5-sonnet');

  // Copilot Test Chat state
  const [copilotPrompt, setCopilotPrompt] = useState('');
  const [copilotHistory, setCopilotHistory] = useState<Array<{ role: 'user' | 'assistant'; text: string; model?: string }>>([]);
  const [isCopilotLoading, setIsCopilotLoading] = useState(false);

  const fetchProviders = async () => {
    setIsLoading(true);
    try {
      const res = await apiClient.getAgentProviders();
      if (res.success && res.data) {
        setProviders(res.data);
        const gemini = res.data.find((p) => p.provider === 'gemini');
        if (gemini) {
          setGeminiModel(gemini.model);
        }
        const openrouter = res.data.find((p) => p.provider === 'openrouter');
        if (openrouter) {
          setOpenRouterModel(openrouter.model);
        }
      }
    } catch (err) {
      console.error('Failed to load agent providers:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProviders();
  }, []);

  const handleSaveProvider = async (providerName: string, apiKey: string, model: string) => {
    setSaveStatus((prev) => ({ ...prev, [providerName]: 'saving' }));
    try {
      const payload: any = {
        model,
        is_active: true,
      };
      if (apiKey.trim()) {
        payload.api_key = apiKey.trim();
      }

      const res = await apiClient.updateAgentProvider(providerName, payload);
      if (res.success) {
        setSaveStatus((prev) => ({ ...prev, [providerName]: 'saved' }));
        fetchProviders();
        setTimeout(() => {
          setSaveStatus((prev) => ({ ...prev, [providerName]: '' }));
        }, 3000);
      } else {
        setSaveStatus((prev) => ({ ...prev, [providerName]: 'error' }));
      }
    } catch {
      setSaveStatus((prev) => ({ ...prev, [providerName]: 'error' }));
    }
  };

  const handleTestConnection = async (providerName: string) => {
    setTestingProvider(providerName);
    try {
      const res = await apiClient.testAgentProvider(providerName);
      setTestResults((prev) => ({
        ...prev,
        [providerName]: {
          success: res.success,
          message: res.message || (res.success ? 'Connected' : 'Failed'),
          latency_ms: res.data?.latency_ms,
        },
      }));
    } catch (err: any) {
      setTestResults((prev) => ({
        ...prev,
        [providerName]: {
          success: false,
          message: err?.message || 'Connection test failed',
        },
      }));
    } finally {
      setTestingProvider(null);
    }
  };

  const handleSendCopilotTest = async () => {
    const prompt = copilotPrompt.trim();
    if (!prompt || isCopilotLoading) return;

    setCopilotHistory((prev) => [...prev, { role: 'user', text: prompt }]);
    setCopilotPrompt('');
    setIsCopilotLoading(true);

    try {
      const res = await apiClient.sendAdminCopilotMessage('admin-tester-session', prompt);
      if (res.success && res.data) {
        setCopilotHistory((prev) => [
          ...prev,
          {
            role: 'assistant',
            text: res.data.message,
            model: `${res.data.provider_used} (${res.data.model_used})`,
          },
        ]);
      } else {
        setCopilotHistory((prev) => [
          ...prev,
          { role: 'assistant', text: 'Copilot request failed: ' + (res.message || 'Unknown error') },
        ]);
      }
    } catch {
      setCopilotHistory((prev) => [
        ...prev,
        { role: 'assistant', text: 'Network error communicating with copilot engine.' },
      ]);
    } finally {
      setIsCopilotLoading(false);
    }
  };

  return (
    <div className="space-y-8 font-sans">
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#141414] border border-[#222222] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 bg-[#F5C518]/10 blur-[90px] pointer-events-none rounded-full" />
        <div className="relative z-10 max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1F1F1F] border border-[#2E2E2E] text-[11px] text-[#F5C518] font-mono">
            <Cpu className="w-3.5 h-3.5 text-[#F5C518]" />
            <span>Zero Vendor Lock-In • Dynamic Model Gateway</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            AI Agent & Model Orchestration
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
            Configure primary and fallback LLM providers. Google Gemini is prioritized for fast token generation and minimal cost, while OpenRouter seamlessly handles reasoning failover to Claude 3.5 Sonnet, GPT-4o, or DeepSeek without client interruption.
          </p>
        </div>
      </div>

      {/* Provider Configuration Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 1. Google Gemini (Primary) */}
        <div className="p-6 rounded-3xl bg-[#141414] border border-[#262626] flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-base">Google Gemini API</h3>
                  <span className="text-[10px] font-mono text-emerald-400 font-semibold">
                    Primary Provider (Default)
                  </span>
                </div>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-mono font-bold">
                ACTIVE
              </span>
            </div>

            <p className="text-xs text-neutral-400 leading-relaxed">
              Powers low-latency visitor chat and tool execution. Highly economical token cost for public-facing discovery sessions.
            </p>

            {/* Model Selection */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-neutral-300 uppercase tracking-wider">
                Active Model
              </label>
              <select
                value={geminiModel}
                onChange={(e) => setGeminiModel(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#2E2E2E] text-xs text-white focus:outline-none focus:border-[#F5C518]"
              >
                <option value="gemini-1.5-flash">gemini-1.5-flash (Recommended: Ultra Fast & Economical)</option>
                <option value="gemini-1.5-pro">gemini-1.5-pro (Deep Reasoning & Multimodal)</option>
                <option value="gemini-2.0-flash">gemini-2.0-flash (Next-Gen Preview)</option>
              </select>
            </div>

            {/* API Key Input */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-bold text-neutral-300 uppercase tracking-wider">
                  Gemini API Key
                </label>
                {providers.find((p) => p.provider === 'gemini')?.has_key && (
                  <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Configured in system
                  </span>
                )}
              </div>
              <div className="relative">
                <Key className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  placeholder={
                    providers.find((p) => p.provider === 'gemini')?.api_key_masked ||
                    'Enter AI Studio API Key (AIzaSy...)'
                  }
                  value={geminiKey}
                  onChange={(e) => setGeminiKey(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#2E2E2E] text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#F5C518]"
                />
              </div>
            </div>

            {/* Test results banner */}
            {testResults['gemini'] && (
              <div
                className={`p-3 rounded-xl text-xs flex items-center gap-2 border ${
                  testResults['gemini'].success
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                    : 'bg-red-500/10 border-red-500/30 text-red-300'
                }`}
              >
                {testResults['gemini'].success ? (
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                )}
                <span>
                  {testResults['gemini'].message}
                  {testResults['gemini'].latency_ms && ` (${testResults['gemini'].latency_ms}ms)`}
                </span>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="pt-4 border-t border-[#222222] flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={testingProvider === 'gemini'}
              onClick={() => handleTestConnection('gemini')}
              className="px-4 py-2 rounded-xl bg-[#1F1F1F] hover:bg-[#2A2A2A] text-neutral-200 text-xs font-semibold transition-colors flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {testingProvider === 'gemini' ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Zap className="w-3.5 h-3.5 text-[#F5C518]" />
              )}
              Test Latency
            </button>

            <button
              type="button"
              disabled={saveStatus['gemini'] === 'saving'}
              onClick={() => handleSaveProvider('gemini', geminiKey, geminiModel)}
              className="px-5 py-2 rounded-xl bg-[#F5C518] hover:bg-[#E5B70E] text-black text-xs font-bold transition-colors flex items-center gap-2 cursor-pointer"
            >
              {saveStatus['gemini'] === 'saving' && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              {saveStatus['gemini'] === 'saved' ? 'Saved ✓' : 'Save Changes'}
            </button>
          </div>
        </div>

        {/* 2. OpenRouter API (Fallback & Any Model) */}
        <div className="p-6 rounded-3xl bg-[#141414] border border-[#262626] flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-base">OpenRouter Unified Gateway</h3>
                  <span className="text-[10px] font-mono text-purple-400 font-semibold">
                    Automatic Failover / Multi-Model Hub
                  </span>
                </div>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20 text-[10px] font-mono font-bold">
                STANDBY
              </span>
            </div>

            <p className="text-xs text-neutral-400 leading-relaxed">
              Routes to Anthropic Claude 3.5 Sonnet, OpenAI GPT-4o, DeepSeek, or Meta Llama 3 via a single key without modifying backend code.
            </p>

            {/* Model Selection */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-neutral-300 uppercase tracking-wider">
                Failover Model
              </label>
              <select
                value={openRouterModel}
                onChange={(e) => setOpenRouterModel(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#2E2E2E] text-xs text-white focus:outline-none focus:border-[#F5C518]"
              >
                <option value="anthropic/claude-3.5-sonnet">anthropic/claude-3.5-sonnet (High-Precision Reasoning)</option>
                <option value="openai/gpt-4o">openai/gpt-4o (Omni Function Calling)</option>
                <option value="openai/gpt-4o-mini">openai/gpt-4o-mini (Speed & Low Cost)</option>
                <option value="deepseek/deepseek-chat">deepseek/deepseek-chat (Ultra Affordable)</option>
                <option value="meta-llama/llama-3.1-70b-instruct">meta-llama/llama-3.1-70b-instruct (Open Weights)</option>
              </select>
            </div>

            {/* API Key Input */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-bold text-neutral-300 uppercase tracking-wider">
                  OpenRouter API Key
                </label>
                {providers.find((p) => p.provider === 'openrouter')?.has_key && (
                  <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Configured in system
                  </span>
                )}
              </div>
              <div className="relative">
                <Key className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  placeholder={
                    providers.find((p) => p.provider === 'openrouter')?.api_key_masked ||
                    'Enter OpenRouter API Key (sk-or-v1-...)'
                  }
                  value={openRouterKey}
                  onChange={(e) => setOpenRouterKey(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#2E2E2E] text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#F5C518]"
                />
              </div>
            </div>

            {/* Test results banner */}
            {testResults['openrouter'] && (
              <div
                className={`p-3 rounded-xl text-xs flex items-center gap-2 border ${
                  testResults['openrouter'].success
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                    : 'bg-red-500/10 border-red-500/30 text-red-300'
                }`}
              >
                {testResults['openrouter'].success ? (
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                )}
                <span>
                  {testResults['openrouter'].message}
                  {testResults['openrouter'].latency_ms && ` (${testResults['openrouter'].latency_ms}ms)`}
                </span>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="pt-4 border-t border-[#222222] flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={testingProvider === 'openrouter'}
              onClick={() => handleTestConnection('openrouter')}
              className="px-4 py-2 rounded-xl bg-[#1F1F1F] hover:bg-[#2A2A2A] text-neutral-200 text-xs font-semibold transition-colors flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {testingProvider === 'openrouter' ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Zap className="w-3.5 h-3.5 text-purple-400" />
              )}
              Test Latency
            </button>

            <button
              type="button"
              disabled={saveStatus['openrouter'] === 'saving'}
              onClick={() => handleSaveProvider('openrouter', openRouterKey, openRouterModel)}
              className="px-5 py-2 rounded-xl bg-[#F5C518] hover:bg-[#E5B70E] text-black text-xs font-bold transition-colors flex items-center gap-2 cursor-pointer"
            >
              {saveStatus['openrouter'] === 'saving' && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              {saveStatus['openrouter'] === 'saved' ? 'Saved ✓' : 'Save Changes'}
            </button>
          </div>
        </div>
      </div>

      {/* Internal Admin Copilot Interactive Sandbox */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#141414] border border-[#222222] space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#222222] pb-4">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#F5C518]" />
              Admin Operations Copilot Sandbox
            </h3>
            <p className="text-xs text-neutral-400">
              Test internal tool calling (lead diagnostics, article drafting, knowledge lookup) in real-time.
            </p>
          </div>
          <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-[#1F1F1F] text-[#F5C518] border border-[#2E2E2E]">
            Autonomous Execution Active
          </span>
        </div>

        {/* Chat message output stream */}
        <div className="min-h-[140px] max-h-[300px] overflow-y-auto space-y-3 p-4 rounded-2xl bg-[#0A0A0A] border border-[#1F1F1F] text-xs">
          {copilotHistory.length === 0 ? (
            <p className="text-neutral-500 text-center py-6">
              Prompt the internal copilot to diagnose a lead, draft an article, or verify our production agent capabilities.
            </p>
          ) : (
            copilotHistory.map((item, idx) => (
              <div key={idx} className={`p-3 rounded-xl leading-relaxed ${item.role === 'user' ? 'bg-[#1C1C1C] text-white' : 'bg-[#141414] border border-[#242424] text-neutral-200'}`}>
                <div className="flex items-center justify-between text-[10px] font-mono text-neutral-500 mb-1">
                  <span className="font-bold text-[#F5C518] uppercase">{item.role === 'user' ? 'Operator' : 'Copilot'}</span>
                  {item.model && <span>{item.model}</span>}
                </div>
                <p className="whitespace-pre-wrap">{item.text}</p>
              </div>
            ))
          )}
          {isCopilotLoading && (
            <div className="flex items-center gap-2 text-[#F5C518] text-xs py-2">
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>Orchestrating agent response...</span>
            </div>
          )}
        </div>

        {/* Input box */}
        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="e.g., 'Diagnose lead #1 and propose outreach channel' or 'Draft a blog article on AI Agent Reliability'"
            value={copilotPrompt}
            onChange={(e) => setCopilotPrompt(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendCopilotTest()}
            className="flex-1 px-4 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#F5C518]"
          />
          <button
            type="button"
            disabled={isCopilotLoading || !copilotPrompt.trim()}
            onClick={handleSendCopilotTest}
            className="px-5 py-2.5 rounded-xl bg-[#F5C518] hover:bg-[#E5B70E] text-black font-bold text-xs flex items-center gap-2 transition-colors cursor-pointer disabled:opacity-40"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Send</span>
          </button>
        </div>
      </div>
    </div>
  );
}
