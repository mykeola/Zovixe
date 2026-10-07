'use client';

import React from 'react';
import { useAuth } from '@/context/AuthContext';
import {
  FileText,
  Users,
  MessageSquare,
  Shield,
  PenTool,
  Headphones,
  Zap,
  ArrowUpRight,
  Database,
  Layers,
  Sparkles,
} from 'lucide-react';

interface OverviewDashboardViewProps {
  onNavigate: (tab: 'overview' | 'blog' | 'leads' | 'users') => void;
}

export function OverviewDashboardView({ onNavigate }: OverviewDashboardViewProps) {
  const { user, hasRole } = useAuth();

  return (
    <div className="space-y-8 font-sans">
      {/* Welcome banner */}
      <div className="relative overflow-hidden rounded-3xl border border-[#222222] bg-[#141414] p-5 sm:p-8 lg:p-10 shadow-2xl">
        {/* Subtle yellow glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#F5C518]/10 blur-[100px] pointer-events-none rounded-full" />

        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-[#1F1F1F] border border-[#2E2E2E] text-[10px] sm:text-xs text-[#F5C518] font-mono">
            <span className="w-2 h-2 rounded-full bg-[#F5C518] animate-pulse" />
            <span>Modular Monolith & Event-Driven Architecture</span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Welcome, {user?.name}
          </h1>

          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
            Operating under the{' '}
            <span className="text-[#F5C518] font-bold">{user?.role_label}</span> role with strict domain isolation and asynchronous domain event dispatching.
          </p>
        </div>
      </div>

      {/* Domain Modules & Capabilities Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider">
            Available Domain Capabilities
          </h2>
          <span className="text-xs text-neutral-500 font-mono">Role: {user?.role_label}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Blog Publishing Studio */}
          <div
            onClick={() => hasRole(['admin', 'content_writer']) && onNavigate('blog')}
            className={`p-7 rounded-3xl border transition-all duration-300 ${
              hasRole(['admin', 'content_writer'])
                ? 'border-[#222222] bg-[#141414] hover:bg-[#1A1A1A] hover:border-[#F5C518]/50 cursor-pointer group shadow-lg hover:-translate-y-1'
                : 'border-[#1F1F1F] bg-[#101010] opacity-40 cursor-not-allowed'
            }`}
          >
            <div className="w-11 h-11 rounded-2xl bg-[#0A0A0A] border border-[#2A2A2A] text-[#F5C518] flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
              <FileText className="w-5 h-5" />
            </div>

            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white group-hover:text-[#F5C518] transition-colors tracking-tight">
                Blog Studio
              </h3>
              {hasRole(['admin', 'content_writer']) && (
                <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-[#F5C518] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              )}
            </div>

            <p className="text-xs text-neutral-400 mt-2.5 leading-relaxed">
              Author technical posts, upload featured media, manage draft/live status, and broadcast publication events.
            </p>

            <div className="mt-6 pt-4 border-t border-[#1F1F1F] flex items-center justify-between text-[11px] font-mono">
              <span className="text-neutral-500">Domain: Src/Blog</span>
              <span className={hasRole(['admin', 'content_writer']) ? 'text-[#F5C518] font-semibold' : 'text-neutral-600'}>
                {hasRole(['admin', 'content_writer']) ? 'Granted' : 'Locked'}
              </span>
            </div>
          </div>

          {/* Leads CRM & Outreach */}
          <div
            onClick={() => hasRole(['admin', 'personal_assistant']) && onNavigate('leads')}
            className={`p-7 rounded-3xl border transition-all duration-300 ${
              hasRole(['admin', 'personal_assistant'])
                ? 'border-[#222222] bg-[#141414] hover:bg-[#1A1A1A] hover:border-[#F5C518]/50 cursor-pointer group shadow-lg hover:-translate-y-1'
                : 'border-[#1F1F1F] bg-[#101010] opacity-40 cursor-not-allowed'
            }`}
          >
            <div className="w-11 h-11 rounded-2xl bg-[#0A0A0A] border border-[#2A2A2A] text-[#F5C518] flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
              <MessageSquare className="w-5 h-5" />
            </div>

            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white group-hover:text-[#F5C518] transition-colors tracking-tight">
                Leads CRM & Outreach
              </h3>
              {hasRole(['admin', 'personal_assistant']) && (
                <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-[#F5C518] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              )}
            </div>

            <p className="text-xs text-neutral-400 mt-2.5 leading-relaxed">
              Inbox for inbound consultation leads, multi-channel outreach tracking (Phone, Email, LinkedIn), and stage management.
            </p>

            <div className="mt-6 pt-4 border-t border-[#1F1F1F] flex items-center justify-between text-[11px] font-mono">
              <span className="text-neutral-500">Domain: Src/Leads</span>
              <span className={hasRole(['admin', 'personal_assistant']) ? 'text-[#F5C518] font-semibold' : 'text-neutral-600'}>
                {hasRole(['admin', 'personal_assistant']) ? 'Granted' : 'Locked'}
              </span>
            </div>
          </div>

          {/* Team Roster & Roles */}
          <div
            onClick={() => user?.role === 'admin' && onNavigate('users')}
            className={`p-7 rounded-3xl border transition-all duration-300 ${
              user?.role === 'admin'
                ? 'border-[#222222] bg-[#141414] hover:bg-[#1A1A1A] hover:border-[#F5C518]/50 cursor-pointer group shadow-lg hover:-translate-y-1'
                : 'border-[#1F1F1F] bg-[#101010] opacity-40 cursor-not-allowed'
            }`}
          >
            <div className="w-11 h-11 rounded-2xl bg-[#0A0A0A] border border-[#2A2A2A] text-[#F5C518] flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
              <Users className="w-5 h-5" />
            </div>

            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white group-hover:text-[#F5C518] transition-colors tracking-tight">
                Team & Roles
              </h3>
              {user?.role === 'admin' && (
                <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-[#F5C518] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              )}
            </div>

            <p className="text-xs text-neutral-400 mt-2.5 leading-relaxed">
              Staff user provisioning, granular role boundary enforcement, and credential management.
            </p>

            <div className="mt-6 pt-4 border-t border-[#1F1F1F] flex items-center justify-between text-[11px] font-mono">
              <span className="text-neutral-500">Domain: Src/Auth</span>
              <span className={user?.role === 'admin' ? 'text-[#F5C518] font-semibold' : 'text-neutral-600'}>
                {user?.role === 'admin' ? 'Super Admin' : 'Locked'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Architecture Specs */}
      <div className="p-8 rounded-3xl border border-[#222222] bg-[#141414]">
        <div className="flex items-center gap-2 font-bold text-white text-sm mb-4">
          <Layers className="w-4 h-4 text-[#F5C518]" />
          <span>Active Architecture Specification</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-[#0A0A0A] border border-[#222222]">
            <p className="font-bold text-white mb-1">Single-Tenant Modular Monolith</p>
            <p className="text-neutral-400">Encapsulated sub-domains in `src/Auth`, `src/Blog`, `src/Leads`, and `src/Portfolio`.</p>
          </div>
          <div className="p-4 rounded-2xl bg-[#0A0A0A] border border-[#222222]">
            <p className="font-bold text-white mb-1">Event-Driven Architecture (EDA)</p>
            <p className="text-neutral-400">Queued listeners decoupled via domain events (`BlogPostPublished`, `LeadOutreachLogged`).</p>
          </div>
          <div className="p-4 rounded-2xl bg-[#0A0A0A] border border-[#222222]">
            <p className="font-bold text-white mb-1">Database & Authentication</p>
            <p className="text-neutral-400">MySQL (XAMPP `zovixe` database) + Laravel Sanctum Bearer tokens.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
