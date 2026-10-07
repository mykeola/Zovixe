'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { apiClient } from '@/lib/api-client';
import {
  MessageSquare,
  X,
  Send,
  Loader2,
  Sparkles,
  Bot,
  User,
  ArrowRight,
  RotateCcw,
  Zap,
  CheckCircle2,
  ChevronDown,
} from 'lucide-react';

interface AiAgentWidgetProps {
  onBookCallClick: (service?: string) => void;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  provider?: string;
  model?: string;
  tools?: Array<{ tool: string; arguments: any; result: any }>;
  createdAt: string;
}

const PROMPT_SUGGESTIONS = [
  'What production AI agents can you build for my team?',
  'Diagnose our operational bottlenecks',
  'How does Forward Deployed Engineering work?',
  'Book a structural systems audit',
];

export const AiAgentWidget: React.FC<AiAgentWidgetProps> = ({ onBookCallClick }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [sessionId, setSessionId] = useState('');
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize unique session ID
  useEffect(() => {
    let storedSession = typeof window !== 'undefined' ? localStorage.getItem('zovixe_agent_session') : null;
    if (!storedSession) {
      storedSession = 'sess_' + Math.random().toString(36).substring(2, 11) + '_' + Date.now();
      if (typeof window !== 'undefined') {
        localStorage.setItem('zovixe_agent_session', storedSession);
      }
    }
    setSessionId(storedSession);

    // Initial greeting
    setMessages([
      {
        id: 'initial-greeting',
        role: 'assistant',
        content:
          "Welcome to Zovixe Digital Studio. I'm your Senior Systems Architect.\n\nWe build and embed production AI agents that eliminate operational bottlenecks in finance, support, onboarding, and workflow routing. What manual friction is your team currently trying to scale past?",
        createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  }, []);

  // Auto-scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputMessage).trim();
    if (!text || isLoading) return;

    const userMessage: ChatMessage = {
      id: 'msg_' + Date.now(),
      role: 'user',
      content: text,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const res = await apiClient.sendAgentMessage(sessionId, text, 'visitor_sales');

      if (res.success && res.data) {
        const assistantMsg: ChatMessage = {
          id: 'res_' + Date.now(),
          role: 'assistant',
          content: res.data.message,
          provider: res.data.provider_used,
          model: res.data.model_used,
          tools: res.data.tools_executed,
          createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        setMessages((prev) => [...prev, assistantMsg]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: 'err_' + Date.now(),
            role: 'assistant',
            content: 'Our systems routing engine is re-calibrating. Please reach out directly or schedule your systems audit using the button below.',
            createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: 'err_' + Date.now(),
          role: 'assistant',
          content: 'Network connection interrupted. Would you like to schedule your systems audit directly?',
          createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const resetChat = () => {
    const newSession = 'sess_' + Math.random().toString(36).substring(2, 11) + '_' + Date.now();
    setSessionId(newSession);
    if (typeof window !== 'undefined') {
      localStorage.setItem('zovixe_agent_session', newSession);
    }
    setMessages([
      {
        id: 'initial-greeting',
        role: 'assistant',
        content:
          "Session refreshed. What operational bottleneck or AI agent architecture can I help design for your brand?",
        createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  return (
    <>
      {/* Floating Launcher Button */}
      <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40">
        <motion.button
          type="button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Open AI Systems Architect Chat"
          className="relative flex items-center gap-3 px-4 py-3 rounded-full bg-[#0A0A0A] text-white border border-[#2E2E2E] shadow-2xl hover:border-[#F5C518]/60 transition-colors group cursor-pointer"
        >
          {/* Glowing pulse ring */}
          <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F5C518] opacity-75" />
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[#F5C518]" />
          </span>

          <img
            src="/images/zovixe-icon.webp"
            alt="Zovixe Logo"
            className="w-6 h-6 object-contain rounded-md"
          />

          <div className="hidden sm:flex flex-col text-left">
            <span className="text-xs font-bold text-white tracking-tight flex items-center gap-1.5">
              <span>AI Architect</span>
              <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-[#1C1C1C] text-[#F5C518] border border-[#2C2C2C]">
                LIVE
              </span>
            </span>
            <span className="text-[10px] text-neutral-400">Ask systems questions</span>
          </div>
        </motion.button>
      </div>

      {/* Expandable Chat Dialog */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed bottom-20 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[430px] h-[540px] max-h-[82vh] bg-[#0E0E0E] text-white border border-[#262626] rounded-3xl shadow-2xl flex flex-col overflow-hidden backdrop-blur-2xl"
          >
            {/* Header */}
            <div className="p-4 bg-[#141414] border-b border-[#222222] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img
                    src="/images/zovixe-icon.webp"
                    alt="Zovixe"
                    className="w-8 h-8 rounded-lg object-contain shadow-md"
                  />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-[#141414]" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-white flex items-center gap-1.5">
                    <span>Zovixe Systems Architect</span>
                  </h3>
                  <p className="text-[10px] text-neutral-400 font-mono">
                    Model-Agnostic • Anthropic / OpenAI / Google
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={resetChat}
                  title="Reset conversation"
                  className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title="Close chat"
                  className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages Scroll Area */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3.5 text-xs">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-2.5 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.role === 'assistant' && (
                    <div className="w-6 h-6 rounded-lg bg-[#1F1F1F] border border-[#2C2C2C] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Bot className="w-3.5 h-3.5 text-[#F5C518]" />
                    </div>
                  )}

                  <div
                    className={`max-w-[82%] rounded-2xl p-3 leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-[#F5C518] text-black font-medium shadow-sm'
                        : 'bg-[#161616] border border-[#262626] text-neutral-200'
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{msg.content}</p>

                    {/* Tool executions feedback */}
                    {msg.tools && msg.tools.length > 0 && (
                      <div className="mt-2.5 pt-2 border-t border-[#2A2A2A] space-y-2">
                        {msg.tools.map((t, idx) => (
                          <div
                            key={idx}
                            className="bg-[#0E0E0E] border border-[#262626] rounded-xl p-2.5 text-[11px]"
                          >
                            {t.tool === 'recommend_agent_architecture' && t.result.success && (
                              <div className="space-y-1">
                                <span className="inline-flex items-center gap-1 text-[10px] text-[#F5C518] font-bold uppercase tracking-wider">
                                  <Zap className="w-3 h-3 text-[#F5C518]" />
                                  Architectural Blueprint Matched
                                </span>
                                <p className="font-bold text-white">{t.result.recommended_agent}</p>
                                <p className="text-neutral-400 text-[10px] font-mono">
                                  {t.result.recommended_stack}
                                </p>
                              </div>
                            )}

                            {t.tool === 'qualify_lead' && t.result.success && (
                              <div className="flex items-center gap-1.5 text-emerald-400 font-medium">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>Inquiry recorded in Zovixe systems engineering queue</span>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="mt-1 flex items-center justify-between text-[9px] text-neutral-500 font-mono">
                      <span>{msg.createdAt}</span>
                      {msg.model && <span className="text-[8px] uppercase">{msg.model.split('/')[1] || msg.model}</span>}
                    </div>
                  </div>

                  {msg.role === 'user' && (
                    <div className="w-6 h-6 rounded-lg bg-neutral-800 border border-neutral-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <User className="w-3.5 h-3.5 text-neutral-300" />
                    </div>
                  )}
                </div>
              ))}

              {/* Typing indicator */}
              {isLoading && (
                <div className="flex items-center gap-2 text-neutral-400 text-[11px] p-2 bg-[#161616] rounded-2xl max-w-[200px] border border-[#242424]">
                  <Loader2 className="w-3.5 h-3.5 text-[#F5C518] animate-spin" />
                  <span>Formulating systems reply...</span>
                </div>
              )}

              {/* Direct Booking Action Callout */}
              <div className="p-3 bg-[#161616] border border-[#282828] rounded-2xl flex items-center justify-between gap-3 shadow-md">
                <div>
                  <p className="text-[11px] font-bold text-white">Need a custom technical roadmap?</p>
                  <p className="text-[10px] text-neutral-400">Request a free structural systems audit</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    onBookCallClick('AI Implementation Partner');
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#F5C518] text-black text-[10px] font-bold hover:bg-[#E5B70E] transition-colors flex-shrink-0 cursor-pointer"
                >
                  <span>Book Call</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompt Chips */}
            <div className="px-4 py-2 border-t border-[#1C1C1C] bg-[#121212] overflow-x-auto no-scrollbar flex items-center gap-1.5 whitespace-nowrap">
              {PROMPT_SUGGESTIONS.map((prompt, i) => (
                <button
                  key={i}
                  type="button"
                  disabled={isLoading}
                  onClick={() => handleSendMessage(prompt)}
                  className="px-2.5 py-1 rounded-full bg-[#1A1A1A] hover:bg-[#252525] border border-[#2C2C2C] text-[10px] text-neutral-300 hover:text-white transition-colors cursor-pointer flex-shrink-0"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="p-3 bg-[#141414] border-t border-[#222222] flex items-center gap-2"
            >
              <input
                type="text"
                placeholder="Ask about AI agents, bottlenecks, or architectures..."
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                disabled={isLoading}
                className="flex-1 px-3.5 py-2 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#F5C518]"
              />
              <button
                type="submit"
                disabled={isLoading || !inputMessage.trim()}
                aria-label="Send prompt"
                className="p-2 rounded-xl bg-[#F5C518] hover:bg-[#E5B70E] text-black disabled:opacity-40 disabled:hover:bg-[#F5C518] transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
