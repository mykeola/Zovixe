'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import {
  FileText,
  Users,
  MessageSquare,
  LogOut,
  Shield,
  PenTool,
  Headphones,
  LayoutDashboard,
  ExternalLink,
  X,
  Bot,
} from 'lucide-react';

interface AdminSidebarProps {
  activeTab: 'overview' | 'blog' | 'leads' | 'users' | 'agents';
  onSelectTab: (tab: 'overview' | 'blog' | 'leads' | 'users' | 'agents') => void;
  isOpen?: boolean;
  onClose?: () => void;
}

export function AdminSidebar({ activeTab, onSelectTab, isOpen = false, onClose }: AdminSidebarProps) {
  const { user, logout, hasRole } = useAuth();

  const handleSelect = (tab: 'overview' | 'blog' | 'leads' | 'users' | 'agents') => {
    onSelectTab(tab);
    if (onClose) onClose();
  };

  const getRoleBadge = () => {
    switch (user?.role) {
      case 'admin':
        return {
          icon: <Shield className="w-3.5 h-3.5 text-[#F5C518]" />,
          label: 'Super Admin',
          bg: 'bg-[#F5C518]/10 text-[#F5C518] border-[#F5C518]/30',
        };
      case 'content_writer':
        return {
          icon: <PenTool className="w-3.5 h-3.5 text-white" />,
          label: 'Content Writer',
          bg: 'bg-white/10 text-white border-white/20',
        };
      case 'personal_assistant':
        return {
          icon: <Headphones className="w-3.5 h-3.5 text-neutral-300" />,
          label: 'Personal Assistant',
          bg: 'bg-neutral-800 text-neutral-300 border-neutral-700',
        };
      default:
        return {
          icon: null,
          label: 'Staff Member',
          bg: 'bg-neutral-800 text-neutral-400 border-neutral-700',
        };
    }
  };

  const badge = getRoleBadge();

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden transition-opacity"
        />
      )}

      {/* Sidebar Container: Fixed slide-over on mobile, sticky sidebar on desktop */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 lg:w-64 border-r border-[#1F1F1F] bg-[#0A0A0A] text-white flex flex-col justify-between h-screen shrink-0 select-none transition-transform duration-300 ease-in-out lg:translate-x-0 lg:sticky lg:top-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          {/* Brand header */}
          <div className="p-5 lg:p-6 border-b border-[#1F1F1F] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src="/images/zovixe-icon.webp"
                alt="Zovixe Logo"
                className="w-8 h-8 rounded-lg object-contain shadow-md"
              />
              <div>
                <h2 className="font-bold text-white text-sm tracking-tight">Zovixe Studio</h2>
                <p className="text-[10px] text-neutral-400 uppercase tracking-widest font-mono">Workspace</p>
              </div>
            </div>

            {/* Mobile close button */}
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation sidebar"
                className="lg:hidden p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800/80 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

        {/* Navigation Items */}
        <div className="p-4 space-y-1.5">
          {/* Overview */}
          <button
            type="button"
            onClick={() => handleSelect('overview')}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-full text-xs font-semibold transition-all duration-150 cursor-pointer ${
              activeTab === 'overview'
                ? 'bg-[#F5C518] text-black shadow-md shadow-[#F5C518]/15'
                : 'text-neutral-400 hover:text-white hover:bg-[#141414]'
            }`}
          >
            <LayoutDashboard className={`w-4 h-4 ${activeTab === 'overview' ? 'text-black' : 'text-neutral-400'}`} />
            Overview
          </button>

          {/* Blog Studio: Admin & Content Writer */}
          {hasRole(['admin', 'content_writer']) && (
            <button
              type="button"
              onClick={() => handleSelect('blog')}
              className={`w-full flex items-center justify-between px-4 py-2.5 rounded-full text-xs font-semibold transition-all duration-150 cursor-pointer ${
                activeTab === 'blog'
                  ? 'bg-[#F5C518] text-black shadow-md shadow-[#F5C518]/15'
                : 'text-neutral-400 hover:text-white hover:bg-[#141414]'
              }`}
            >
              <div className="flex items-center gap-3">
                <FileText className={`w-4 h-4 ${activeTab === 'blog' ? 'text-black' : 'text-neutral-400'}`} />
                Blog Studio
              </div>
              {user?.role === 'content_writer' && (
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${activeTab === 'blog' ? 'bg-black/10 text-black' : 'bg-neutral-800 text-neutral-300'}`}>
                  Assigned
                </span>
              )}
            </button>
          )}

          {/* Leads CRM: Admin & Personal Assistant */}
          {hasRole(['admin', 'personal_assistant']) && (
            <button
              type="button"
              onClick={() => handleSelect('leads')}
              className={`w-full flex items-center justify-between px-4 py-2.5 rounded-full text-xs font-semibold transition-all duration-150 cursor-pointer ${
                activeTab === 'leads'
                  ? 'bg-[#F5C518] text-black shadow-md shadow-[#F5C518]/15'
                : 'text-neutral-400 hover:text-white hover:bg-[#141414]'
              }`}
            >
              <div className="flex items-center gap-3">
                <MessageSquare className={`w-4 h-4 ${activeTab === 'leads' ? 'text-black' : 'text-neutral-400'}`} />
                Leads CRM
              </div>
              {user?.role === 'personal_assistant' && (
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${activeTab === 'leads' ? 'bg-black/10 text-black' : 'bg-neutral-800 text-neutral-300'}`}>
                  Assigned
                </span>
              )}
            </button>
          )}

          {/* User Management: Admin Only */}
          {user?.role === 'admin' && (
            <button
              type="button"
              onClick={() => handleSelect('users')}
              className={`w-full flex items-center justify-between px-4 py-2.5 rounded-full text-xs font-semibold transition-all duration-150 cursor-pointer ${
                activeTab === 'users'
                  ? 'bg-[#F5C518] text-black shadow-md shadow-[#F5C518]/15'
                : 'text-neutral-400 hover:text-white hover:bg-[#141414]'
              }`}
            >
              <div className="flex items-center gap-3">
                <Users className={`w-4 h-4 ${activeTab === 'users' ? 'text-black' : 'text-neutral-400'}`} />
                Team Roster
              </div>
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${activeTab === 'users' ? 'bg-black/10 text-black' : 'bg-[#F5C518]/20 text-[#F5C518]'}`}>
                Admin
              </span>
            </button>
          )}

          {/* AI Agent & Models: Admin Only */}
          {user?.role === 'admin' && (
            <button
              type="button"
              onClick={() => handleSelect('agents')}
              className={`w-full flex items-center justify-between px-4 py-2.5 rounded-full text-xs font-semibold transition-all duration-150 cursor-pointer ${
                activeTab === 'agents'
                  ? 'bg-[#F5C518] text-black shadow-md shadow-[#F5C518]/15'
                : 'text-neutral-400 hover:text-white hover:bg-[#141414]'
              }`}
            >
              <div className="flex items-center gap-3">
                <Bot className={`w-4 h-4 ${activeTab === 'agents' ? 'text-black' : 'text-neutral-400'}`} />
                AI Agent & Models
              </div>
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${activeTab === 'agents' ? 'bg-black/10 text-black' : 'bg-[#F5C518]/20 text-[#F5C518]'}`}>
                LLM
              </span>
            </button>
          )}
        </div>

        {/* Public view links */}
        <div className="p-4 pt-2">
          <div className="p-3 rounded-2xl bg-[#141414] border border-[#222222] space-y-2">
            <p className="text-[10px] font-mono uppercase tracking-wider text-neutral-500">Live Website</p>
            <Link
              href="/blog"
              target="_blank"
              className="flex items-center justify-between text-xs text-neutral-300 hover:text-[#F5C518] transition-colors"
            >
              <span>Public Blog</span>
              <ExternalLink className="w-3.5 h-3.5 text-neutral-500" />
            </Link>
            <Link
              href="/"
              target="_blank"
              className="flex items-center justify-between text-xs text-neutral-300 hover:text-[#F5C518] transition-colors"
            >
              <span>Homepage</span>
              <ExternalLink className="w-3.5 h-3.5 text-neutral-500" />
            </Link>
          </div>
        </div>
      </div>

      {/* User profile footer */}
      <div className="p-4 border-t border-[#1F1F1F] bg-[#0E0E0E]">
        <div className="flex items-center justify-between gap-3 mb-3">
          <div className="truncate">
            <p className="text-xs font-bold text-white truncate">{user?.name || 'Staff User'}</p>
            <p className="text-[11px] text-neutral-400 truncate">{user?.email}</p>
          </div>
          <button
            type="button"
            onClick={() => logout()}
            title="Log out"
            className="p-2 rounded-xl text-neutral-400 hover:text-[#F5C518] hover:bg-[#1A1A1A] transition-colors"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>

        {/* Role badge */}
        <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11px] font-semibold ${badge.bg}`}>
          {badge.icon}
          <span>{badge.label}</span>
        </div>
      </div>
    </aside>
  </>
  );
}
