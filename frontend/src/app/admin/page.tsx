'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { BlogStudioView } from '@/components/admin/BlogStudioView';
import { LeadsCRMView } from '@/components/admin/LeadsCRMView';
import { TeamUsersView } from '@/components/admin/TeamUsersView';
import { OverviewDashboardView } from '@/components/admin/OverviewDashboardView';
import { AgentSettingsView } from '@/components/admin/AgentSettingsView';
import { ShieldAlert, RefreshCw, Menu, X } from 'lucide-react';

export default function AdminDashboardPage() {
  const router = useRouter();
  const { user, isLoading, hasRole } = useAuth();
  const [activeTab, setActiveTab] = useState<'overview' | 'blog' | 'leads' | 'users' | 'agents'>('overview');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Route protection
  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/admin/login');
    }
  }, [user, isLoading, router]);

  // Set default active tab based on role
  useEffect(() => {
    if (user) {
      if (user.role === 'content_writer') {
        setActiveTab('blog');
      } else if (user.role === 'personal_assistant') {
        setActiveTab('leads');
      }
    }
  }, [user]);

  if (isLoading || !user) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex flex-col items-center justify-center text-neutral-400">
        <div className="w-8 h-8 border-2 border-neutral-700 border-t-[#F5C518] rounded-full animate-spin mb-3" />
        <p className="text-xs font-mono uppercase tracking-wider text-neutral-400">Authenticating workspace credentials...</p>
      </div>
    );
  }

  // Check tab permission
  const canAccessTab = (tab: typeof activeTab) => {
    switch (tab) {
      case 'overview':
        return true;
      case 'blog':
        return hasRole(['admin', 'content_writer']);
      case 'leads':
        return hasRole(['admin', 'personal_assistant']);
      case 'users':
        return user.role === 'admin';
      case 'agents':
        return user.role === 'admin';
    }
  };

  const getTabLabel = () => {
    switch (activeTab) {
      case 'overview':
        return 'Overview';
      case 'blog':
        return 'Blog Studio';
      case 'leads':
        return 'Leads CRM';
      case 'users':
        return 'Team Roster';
      case 'agents':
        return 'AI Models & Copilot';
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white flex flex-col lg:flex-row">
      {/* Mobile Top App Bar (Sticky) */}
      <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between px-4 py-3 bg-[#0A0A0A]/95 backdrop-blur-md border-b border-[#1F1F1F]">
        <div className="flex items-center gap-2.5">
          <img
            src="/images/zovixe-icon.webp"
            alt="Zovixe Logo"
            className="w-7 h-7 rounded-lg object-contain shadow-sm"
          />
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-white text-xs tracking-tight">Zovixe Studio</span>
              <span className="text-[10px] text-[#F5C518] font-mono font-semibold bg-[#F5C518]/10 border border-[#F5C518]/25 px-1.5 py-0.5 rounded-full">
                {getTabLabel()}
              </span>
            </div>
            <p className="text-[9px] text-neutral-400 font-mono">{user.role_label}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle navigation drawer"
          className="p-2 rounded-xl text-neutral-300 hover:text-white bg-[#141414] border border-[#262626] transition-colors"
        >
          {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </header>

      {/* Role-Aware Left Sidebar / Drawer */}
      <AdminSidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      {/* Main Content Workspace */}
      <main className="flex-1 p-4 sm:p-6 lg:p-10 max-w-7xl w-full mx-auto overflow-y-auto bg-[#0A0A0A]">
        {!canAccessTab(activeTab) ? (
          <div className="p-6 sm:p-8 border border-red-500/20 bg-red-500/10 rounded-3xl text-center max-w-md mx-auto mt-12 sm:mt-20">
            <ShieldAlert className="w-12 h-12 text-red-400 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-white">Access Boundary Enforced</h3>
            <p className="text-xs text-neutral-400 mt-2">
              Your assigned role (<span className="text-[#F5C518] font-semibold">{user.role_label}</span>) is restricted from accessing this domain module.
            </p>
            <button
              type="button"
              onClick={() => setActiveTab('overview')}
              className="mt-5 px-5 py-2 rounded-full bg-[#F5C518] text-black text-xs font-bold hover:bg-[#E5B70E] transition-colors"
            >
              Return to Overview
            </button>
          </div>
        ) : (
          <>
            {activeTab === 'overview' && <OverviewDashboardView onNavigate={setActiveTab} />}
            {activeTab === 'blog' && <BlogStudioView />}
            {activeTab === 'leads' && <LeadsCRMView />}
            {activeTab === 'users' && <TeamUsersView />}
            {activeTab === 'agents' && <AgentSettingsView />}
          </>
        )}
      </main>
    </div>
  );
}
