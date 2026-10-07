'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Lead } from '@/types';
import { apiClient } from '@/lib/api-client';
import { useAuth } from '@/context/AuthContext';
import {
  Plus,
  Search,
  Phone,
  Mail,
  Building,
  Calendar,
  MessageSquare,
  CheckCircle2,
  Trash2,
  Edit2,
  Send,
  RefreshCw,
  UserCheck,
  Sparkles,
  ExternalLink,
  Layers,
  DollarSign,
  Clock,
  Target,
  AlertTriangle,
  FileText,
  ChevronRight,
  Eye,
  Globe,
  Compass,
  Gift,
  History,
  MapPin,
  Activity,
  Download,
  ArrowUpRight,
} from 'lucide-react';

export function LeadsCRMView() {
  const { user } = useAuth();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [search, setSearch] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sourceFilter, setSourceFilter] = useState<string>('all');

  // Modals & Drawers
  const [selectedLeadDetails, setSelectedLeadDetails] = useState<Lead | null>(null);
  const [outreachModalLead, setOutreachModalLead] = useState<Lead | null>(null);
  const [outreachChannel, setOutreachChannel] = useState<'email' | 'phone' | 'linkedin' | 'whatsapp' | 'in_person'>('email');
  const [outreachNotes, setOutreachNotes] = useState<string>('');
  const [outreachStatus, setOutreachStatus] = useState<string>('contacted');
  const [isSubmittingOutreach, setIsSubmittingOutreach] = useState<boolean>(false);

  const [isCreateModalOpen, setIsCreateModalOpen] = useState<boolean>(false);
  const [createForm, setCreateForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    website: '',
    business_model: 'B2B SaaS / Product',
    team_size: '11 - 50',
    revenue_range: '$500k - $2M',
    service_interest: 'AI Implementation Partner',
    primary_bottleneck: '',
    budget_range: '$10,000 - $25,000',
    timeline: 'Within 30 Days',
    target_roi: '',
    message: '',
    status: 'new',
    source: 'direct',
    landing_page: '/',
    conversion_point: 'admin_manual',
    initial_action: 'Manual Consultation Record',
  });
  const [isCreatingLead, setIsCreatingLead] = useState<boolean>(false);

  const fetchLeads = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await apiClient.getAdminLeads({
        status: statusFilter,
        search,
        source: sourceFilter,
      });
      if (res.success && res.data) {
        setLeads(res.data);
      }
    } catch (err) {
      console.error('Failed to load leads:', err);
    } finally {
      setIsLoading(false);
    }
  }, [statusFilter, search, sourceFilter]);

  useEffect(() => {
    let active = true;
    fetchLeads();
    return () => {
      active = false;
    };
  }, [fetchLeads]);

  const handleOutreachSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!outreachModalLead || !outreachNotes.trim()) return;

    setIsSubmittingOutreach(true);
    try {
      const res = await apiClient.logLeadOutreach(outreachModalLead.id, {
        channel: outreachChannel,
        notes: outreachNotes.trim(),
        status: outreachStatus,
      });
      if (res.success && res.data) {
        setLeads((prev) =>
          prev.map((l) => (l.id === outreachModalLead.id ? res.data! : l))
        );
        if (selectedLeadDetails?.id === outreachModalLead.id) {
          setSelectedLeadDetails(res.data);
        }
        setOutreachModalLead(null);
        setOutreachNotes('');
      }
    } catch (err) {
      console.error('Failed to log outreach:', err);
    } finally {
      setIsSubmittingOutreach(false);
    }
  };

  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!createForm.name.trim() || !createForm.email.trim()) return;

    setIsCreatingLead(true);
    try {
      const res = await apiClient.createAdminLead({
        name: createForm.name.trim(),
        email: createForm.email.trim(),
        phone: createForm.phone.trim() || undefined,
        company: createForm.company.trim() || undefined,
        website: createForm.website.trim() || undefined,
        business_model: createForm.business_model,
        team_size: createForm.team_size,
        revenue_range: createForm.revenue_range,
        service_interest: createForm.service_interest,
        primary_bottleneck: createForm.primary_bottleneck.trim() || undefined,
        budget_range: createForm.budget_range,
        timeline: createForm.timeline,
        target_roi: createForm.target_roi.trim() || undefined,
        message: createForm.message.trim() || undefined,
        status: createForm.status,
        source: createForm.source,
        landing_page: createForm.landing_page,
        conversion_point: createForm.conversion_point,
        initial_action: createForm.initial_action,
      });

      if (res.success && res.data) {
        setLeads((prev) => [res.data!, ...prev]);
        setIsCreateModalOpen(false);
        setCreateForm({
          name: '',
          email: '',
          phone: '',
          company: '',
          website: '',
          business_model: 'B2B SaaS / Product',
          team_size: '11 - 50',
          revenue_range: '$500k - $2M',
          service_interest: 'Custom Web Platform & Scalable Architecture',
          primary_bottleneck: '',
          budget_range: '$10,000 - $25,000',
          timeline: 'Within 30 Days',
          target_roi: '',
          message: '',
          status: 'new',
          source: 'direct',
          landing_page: '/',
          conversion_point: 'admin_manual',
          initial_action: 'Manual Consultation Record',
        });
      }
    } catch (err) {
      console.error('Failed to create lead:', err);
    } finally {
      setIsCreatingLead(false);
    }
  };

  const handleDeleteLead = async (leadId: number) => {
    if (!confirm('Are you sure you want to delete this lead? This will also remove all tracked journey touchpoints.')) return;
    try {
      const res = await apiClient.deleteLead(leadId);
      if (res.success) {
        setLeads((prev) => prev.filter((l) => l.id !== leadId));
        if (selectedLeadDetails?.id === leadId) setSelectedLeadDetails(null);
      }
    } catch (err) {
      console.error('Failed to delete lead:', err);
    }
  };

  const applyRecoveryTemplate = (lead: Lead) => {
    setOutreachChannel('email');
    if (!lead.is_completed || lead.status === 'partial') {
      setOutreachNotes(
        `Hi ${lead.name},\n\n` +
        `I noticed you started requesting a systems & architecture audit for ${lead.company || 'your platform'}, but didn't get to finish the questionnaire.\n\n` +
        `We'd love to help you diagnose any performance or scaling bottlenecks. Would you like to finish where you left off, or would it be easier to jump directly on a quick 15-minute introductory call?\n\n` +
        `Here is a direct calendar link to pick a time that works best for you: https://zovixe.com/schedule\n\n` +
        `Best regards,\nPersonal Assistant / Lead Strategy\nZovixe Digital Studio`
      );
      setOutreachStatus('contacted');
    } else {
      setOutreachNotes(
        `Hi ${lead.name},\n\n` +
        `Thank you for completing your systems consultation questionnaire for ${lead.company || 'your team'}.\n\n` +
        `Our Lead Architect reviewed your bottleneck profile ("${lead.primary_bottleneck || lead.service_interest || 'Systems Architecture'}") ` +
        `and your budget/timeline objectives (${lead.budget_range || 'Standard Scope'}).\n\n` +
        `We've prepared our discovery notes and would like to lock in our 30-minute strategy call. ` +
        `Please confirm if this Thursday or Friday afternoon suits your schedule.\n\n` +
        `Best regards,\nPersonal Assistant / Lead Strategy\nZovixe Digital Studio`
      );
      setOutreachStatus('contacted');
    }
  };

  const getStatusBadge = (lead: Lead) => {
    if (!lead.is_completed || lead.status === 'partial') {
      return (
        <span className="inline-flex items-center gap-1 text-[11px] px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 font-semibold">
          <AlertTriangle className="w-3 h-3 text-amber-400" />
          Partial (Step {lead.qualification_step || 1} Drop-off)
        </span>
      );
    }

    switch (lead.status) {
      case 'new':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] px-2.5 py-0.5 rounded-full bg-blue-500/15 text-blue-400 border border-blue-500/30 font-semibold">
            NEW INQUIRY
          </span>
        );
      case 'contacted':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] px-2.5 py-0.5 rounded-full bg-[#F5C518]/15 text-[#F5C518] border border-[#F5C518]/30 font-semibold">
            CONTACTED
          </span>
        );
      case 'in_progress':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] px-2.5 py-0.5 rounded-full bg-purple-500/15 text-purple-300 border border-purple-500/30 font-semibold">
            IN PROGRESS
          </span>
        );
      case 'qualified':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-semibold">
            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
            QUALIFIED
          </span>
        );
      case 'closed_won':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] px-2.5 py-0.5 rounded-full bg-green-500/25 text-green-300 border border-green-500/40 font-bold">
            CLOSED WON
          </span>
        );
      case 'closed_lost':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] px-2.5 py-0.5 rounded-full bg-red-500/15 text-red-400 border border-red-500/30">
            CLOSED LOST
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 text-[11px] px-2.5 py-0.5 rounded-full bg-neutral-800 text-neutral-400 border border-neutral-700">
            {lead.status.replace('_', ' ').toUpperCase()}
          </span>
        );
    }
  };

  const getSourceBadge = (source?: string | null, medium?: string | null) => {
    const s = source?.toLowerCase() || 'direct';

    if (s.includes('google')) {
      return (
        <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full bg-blue-500/15 text-blue-300 border border-blue-500/30 font-medium">
          <Globe className="w-2.5 h-2.5 text-blue-400" />
          Google SERP {medium === 'organic' ? '(Organic)' : ''}
        </span>
      );
    }
    if (s.includes('linkedin')) {
      return (
        <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-300 border border-sky-500/30 font-medium">
          <Compass className="w-2.5 h-2.5 text-sky-400" />
          LinkedIn {medium ? `(${medium})` : ''}
        </span>
      );
    }
    if (s.includes('twitter') || s.includes('x')) {
      return (
        <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full bg-neutral-500/15 text-neutral-200 border border-neutral-500/30 font-medium">
          Twitter / X
        </span>
      );
    }
    if (s === 'direct') {
      return (
        <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full bg-neutral-800 text-neutral-400 border border-neutral-700">
          Direct Traffic
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#F5C518]/10 text-[#F5C518] border border-[#F5C518]/30">
        <Globe className="w-2.5 h-2.5 text-[#F5C518]" />
        {source}
      </span>
    );
  };

  const getActivityIcon = (activityType: string) => {
    switch (activityType) {
      case 'freebie_download':
        return <Gift className="w-3.5 h-3.5 text-cyan-400" />;
      case 'lead_capture_step_1':
        return <UserCheck className="w-3.5 h-3.5 text-amber-400" />;
      case 'qualification_completed':
        return <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />;
      case 'outreach_logged':
        return <MessageSquare className="w-3.5 h-3.5 text-purple-400" />;
      case 'qualification_revisit':
        return <RefreshCw className="w-3.5 h-3.5 text-sky-400" />;
      default:
        return <Activity className="w-3.5 h-3.5 text-[#F5C518]" />;
    }
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
            Leads CRM & Provenance
            <span className="text-xs font-mono px-3 py-1 rounded-full bg-[#1F1F1F] text-[#F5C518] border border-[#2E2E2E]">
              {leads.length} Tracked Leads
            </span>
          </h1>
          <p className="text-sm text-neutral-400 mt-1">
            Personal Assistant & Consulting Pipeline: track lead source origin, entry pages, gated freebie downloads, and complete multi-step journey history.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsCreateModalOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F5C518] hover:bg-[#E5B70E] text-black font-bold text-xs shadow-md shadow-[#F5C518]/20 transition-all hover:-translate-y-0.5 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Lead Manually
        </button>
      </div>

      {/* Filter bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-3 bg-[#141414] border border-[#222222] rounded-2xl">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search leads by name, email, company, source..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#F5C518]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
          {/* Status filter */}
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] text-neutral-400 font-medium">Stage:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] text-xs text-white focus:outline-none focus:border-[#F5C518]"
            >
              <option value="all">All Stages</option>
              <option value="partial">⚠️ Partial Drop-offs</option>
              <option value="qualified">✓ Fully Qualified</option>
              <option value="new">New Inquiries</option>
              <option value="contacted">Contacted</option>
              <option value="in_progress">In Progress</option>
              <option value="closed_won">Closed / Won</option>
              <option value="closed_lost">Closed / Lost</option>
            </select>
          </div>

          {/* Traffic Source filter */}
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] text-neutral-400 font-medium">Origin:</span>
            <select
              value={sourceFilter}
              onChange={(e) => setSourceFilter(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] text-xs text-white focus:outline-none focus:border-[#F5C518]"
            >
              <option value="all">All Origins</option>
              <option value="google_serp">Google SERP</option>
              <option value="linkedin">LinkedIn</option>
              <option value="direct">Direct Traffic</option>
            </select>
          </div>

          <button
            type="button"
            onClick={fetchLeads}
            title="Refresh list"
            className="p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-[#1A1A1A] transition-colors cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Leads Table */}
      <div className="border border-[#222222] rounded-3xl bg-[#141414] overflow-hidden">
        {isLoading ? (
          <div className="p-16 text-center text-neutral-400">
            <div className="w-8 h-8 border-2 border-neutral-700 border-t-[#F5C518] rounded-full animate-spin mx-auto mb-3" />
            <p className="text-xs font-mono uppercase tracking-wider">Accessing lead pipeline & journeys...</p>
          </div>
        ) : leads.length === 0 ? (
          <div className="p-16 text-center">
            <UserCheck className="w-8 h-8 text-[#F5C518] mx-auto mb-3" />
            <p className="text-white font-bold">No leads found</p>
            <p className="text-xs text-neutral-500 mt-1">
              Visitors downloading blog freebies or initiating qualification funnels will be tracked and displayed here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[780px]">
              <thead>
                <tr className="border-b border-[#222222] bg-[#0E0E0E] text-[11px] font-bold text-neutral-400 uppercase tracking-wider">
                  <th className="py-3.5 px-5">Contact Details</th>
                  <th className="py-3.5 px-4">Traffic Origin & Action</th>
                  <th className="py-3.5 px-4">Company & Bottleneck</th>
                  <th className="py-3.5 px-4">Stage</th>
                  <th className="py-3.5 px-4">Budget & Timeline</th>
                  <th className="py-3.5 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1F1F1F] text-xs text-neutral-300">
                {leads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-[#1A1A1A] transition-colors group">
                    {/* Contact */}
                    <td className="py-4 px-5">
                      <div>
                        <button
                          type="button"
                          onClick={() => setSelectedLeadDetails(lead)}
                          className="font-bold text-white group-hover:text-[#F5C518] transition-colors flex items-center gap-1.5 text-left cursor-pointer"
                        >
                          {lead.name}
                          <Eye className="w-3 h-3 text-neutral-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </button>
                        <div className="flex flex-col gap-0.5 text-[11px] text-neutral-400 mt-1">
                          <span className="flex items-center gap-1">
                            <Mail className="w-3 h-3 text-neutral-500" />
                            {lead.email}
                          </span>
                          {lead.phone && (
                            <span className="flex items-center gap-1 font-mono text-[10px]">
                              <Phone className="w-3 h-3 text-neutral-500" />
                              {lead.phone}
                            </span>
                          )}
                        </div>
                      </div>
                    </td>

                    {/* Origin & Provenance */}
                    <td className="py-4 px-4">
                      <div className="space-y-1 max-w-[220px]">
                        <div>{getSourceBadge(lead.source, lead.medium)}</div>
                        <p className="text-[11px] text-neutral-300 font-medium truncate" title={lead.initial_action || lead.service_interest || 'Inquiry'}>
                          {lead.initial_action || lead.service_interest || 'Systems Audit'}
                        </p>
                        {lead.landing_page && (
                          <div className="flex items-center gap-1 text-[10px] text-neutral-500 font-mono truncate" title={lead.landing_page}>
                            <MapPin className="w-2.5 h-2.5 text-neutral-500 flex-shrink-0" />
                            <span>{lead.landing_page}</span>
                          </div>
                        )}
                        {lead.activities && lead.activities.length > 0 && (
                          <span className="inline-flex items-center gap-1 text-[9px] font-mono text-cyan-400 bg-cyan-950/40 border border-cyan-800/40 px-1.5 py-0.5 rounded">
                            <History className="w-2.5 h-2.5" />
                            {lead.activities.length} {lead.activities.length === 1 ? 'event' : 'events'} logged
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Company & Bottlenecks */}
                    <td className="py-4 px-4">
                      <div className="text-xs max-w-xs">
                        <div className="flex items-center gap-1.5 text-white font-bold">
                          <Building className="w-3 h-3 text-[#F5C518]" />
                          <span>{lead.company || 'Not Specified'}</span>
                          {lead.website && (
                            <a
                              href={lead.website.startsWith('http') ? lead.website : `https://${lead.website}`}
                              target="_blank"
                              rel="noreferrer"
                              className="text-neutral-500 hover:text-[#F5C518]"
                              title="Visit Website"
                            >
                              <ExternalLink className="w-2.5 h-2.5" />
                            </a>
                          )}
                        </div>
                        <p className="text-neutral-400 mt-0.5 line-clamp-1">
                          {lead.primary_bottleneck || lead.service_interest || 'General Consultation'}
                        </p>
                        {lead.tech_stack && lead.tech_stack.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-1">
                            {lead.tech_stack.slice(0, 2).map((t, idx) => (
                              <span
                                key={idx}
                                className="text-[9px] font-mono px-1.5 py-0.5 bg-neutral-900 border border-neutral-700 rounded text-neutral-300"
                              >
                                {t}
                              </span>
                            ))}
                            {lead.tech_stack.length > 2 && (
                              <span className="text-[9px] text-neutral-500">
                                +{lead.tech_stack.length - 2} more
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    </td>

                    {/* Stage Badge */}
                    <td className="py-4 px-4">{getStatusBadge(lead)}</td>

                    {/* Budget & Timeline */}
                    <td className="py-4 px-4">
                      <div className="text-[11px] text-neutral-300">
                        <p className="font-semibold text-white">{lead.budget_range || 'Flexible Scope'}</p>
                        <p className="text-neutral-500 mt-0.5 flex items-center gap-1">
                          <Clock className="w-3 h-3 text-neutral-500" />
                          {lead.timeline || 'Unspecified'}
                        </p>
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-5 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => setSelectedLeadDetails(lead)}
                          title="View Complete Lead Dossier & Journey"
                          className="p-2 rounded-xl text-neutral-400 hover:text-[#F5C518] hover:bg-[#202020] transition-colors cursor-pointer"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setOutreachModalLead(lead);
                            applyRecoveryTemplate(lead);
                          }}
                          title="Send Outreach Email / Log Call"
                          className="p-2 rounded-xl text-[#F5C518] hover:bg-[#F5C518]/10 transition-colors cursor-pointer"
                        >
                          <Send className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteLead(lead.id)}
                          title="Delete Lead"
                          className="p-2 rounded-xl text-neutral-500 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* LEAD DOSSIER & ACTIVITY JOURNEY DRAWER */}
      {selectedLeadDetails && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-3xl bg-[#141414] border border-[#222222] rounded-3xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
            {/* Header */}
            <div className="p-6 border-b border-[#222222] flex items-center justify-between bg-[#0E0E0E]">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-bold text-white tracking-tight">
                    {selectedLeadDetails.name}
                  </h3>
                  {getStatusBadge(selectedLeadDetails)}
                </div>
                <p className="text-xs text-neutral-400 mt-1 flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <Mail className="w-3 h-3 text-[#F5C518]" />
                    {selectedLeadDetails.email}
                  </span>
                  {selectedLeadDetails.phone && (
                    <span className="flex items-center gap-1 font-mono">
                      <Phone className="w-3 h-3 text-neutral-500" />
                      {selectedLeadDetails.phone}
                    </span>
                  )}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLeadDetails(null)}
                className="text-neutral-400 hover:text-white text-lg p-2 rounded-full hover:bg-[#202020] transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="p-6 overflow-y-auto space-y-6 text-xs text-neutral-300">
              {/* Drop-off notice if partial */}
              {!selectedLeadDetails.is_completed && (
                <div className="p-3.5 bg-amber-500/10 border border-amber-500/30 rounded-2xl flex items-start gap-2.5 text-amber-300">
                  <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5 text-amber-400" />
                  <div>
                    <p className="font-bold">Partial Funnel Abandonment Detected</p>
                    <p className="text-[11px] text-amber-200/80 mt-0.5">
                      This visitor started the consultation funnel and successfully submitted Step 1 contact information, but dropped off at Step {selectedLeadDetails.qualification_step || 1}. Use the 1-click recovery email to re-engage them.
                    </p>
                  </div>
                </div>
              )}

              {/* 1. TRAFFIC ORIGIN & PROVENANCE CARD */}
              <div className="space-y-2">
                <h4 className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 text-[#F5C518]" />
                  Attribution & Origin Provenance
                </h4>
                <div className="bg-[#0A0A0A] p-4 rounded-2xl border border-[#222222] space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <span className="text-[10px] text-neutral-500 uppercase">Traffic Source</span>
                      <div className="mt-1">{getSourceBadge(selectedLeadDetails.source, selectedLeadDetails.medium)}</div>
                    </div>
                    <div>
                      <span className="text-[10px] text-neutral-500 uppercase">Medium & Campaign</span>
                      <p className="font-mono text-white mt-1">
                        {selectedLeadDetails.medium || 'None'} {selectedLeadDetails.campaign ? `(${selectedLeadDetails.campaign})` : ''}
                      </p>
                    </div>
                    <div>
                      <span className="text-[10px] text-neutral-500 uppercase">Conversion Touchpoint</span>
                      <p className="font-mono text-cyan-400 mt-1">
                        {selectedLeadDetails.conversion_point || 'consultancy_qualification_modal'}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#1C1C1C]">
                    <div>
                      <span className="text-[10px] text-neutral-500 uppercase">Entry Landing Page</span>
                      <p className="font-mono text-neutral-300 mt-0.5 break-all">
                        {selectedLeadDetails.landing_page || '/'}
                      </p>
                    </div>
                    <div>
                      <span className="text-[10px] text-neutral-500 uppercase">First Conversion Action</span>
                      <p className="text-white font-medium mt-0.5">
                        {selectedLeadDetails.initial_action || 'Submitted systems audit inquiry'}
                      </p>
                    </div>
                  </div>

                  {selectedLeadDetails.referrer_url && (
                    <div className="pt-2 border-t border-[#1C1C1C]">
                      <span className="text-[10px] text-neutral-500 uppercase block mb-0.5">Exact Referrer URL</span>
                      <a
                        href={selectedLeadDetails.referrer_url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-neutral-400 hover:text-[#F5C518] font-mono text-[10px] break-all flex items-center gap-1"
                      >
                        {selectedLeadDetails.referrer_url}
                        <ExternalLink className="w-2.5 h-2.5 flex-shrink-0" />
                      </a>
                    </div>
                  )}
                </div>
              </div>

              {/* 2. CHRONOLOGICAL ACTIVITY JOURNEY TIMELINE */}
              <div className="space-y-2">
                <h4 className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider flex items-center gap-1.5">
                  <History className="w-3.5 h-3.5 text-[#F5C518]" />
                  Lead Journey & Activity Feed
                </h4>
                <div className="bg-[#0A0A0A] p-4 rounded-2xl border border-[#222222]">
                  {selectedLeadDetails.activities && selectedLeadDetails.activities.length > 0 ? (
                    <div className="relative pl-6 space-y-4 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#222222]">
                      {selectedLeadDetails.activities.map((act) => (
                        <div key={act.id} className="relative group">
                          {/* Dot / Icon */}
                          <div className="absolute -left-[27px] top-0.5 p-1 rounded-full bg-[#181818] border border-[#2E2E2E] shadow-sm">
                            {getActivityIcon(act.activity_type)}
                          </div>

                          <div className="bg-[#121212] p-3 rounded-xl border border-[#222222] hover:border-[#333333] transition-colors">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                              <span className="font-bold text-white text-xs">{act.title}</span>
                              <span className="text-[10px] text-neutral-500 font-mono flex items-center gap-1">
                                <Clock className="w-2.5 h-2.5" />
                                {new Date(act.created_at).toLocaleString()}
                              </span>
                            </div>

                            {act.description && (
                              <p className="text-[11px] text-neutral-400 mt-1 leading-relaxed">
                                {act.description}
                              </p>
                            )}

                            {act.page_url && (
                              <div className="flex items-center gap-1 mt-1.5 text-[10px] text-neutral-500 font-mono">
                                <MapPin className="w-2.5 h-2.5 text-neutral-600" />
                                <span>{act.page_url}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-6 text-neutral-500">
                      <Activity className="w-5 h-5 mx-auto mb-1 text-neutral-600" />
                      <p className="text-[11px]">No touchpoint activities recorded yet.</p>
                    </div>
                  )}
                </div>
              </div>

              {/* 3. Company & Scale */}
              <div className="space-y-2">
                <h4 className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Building className="w-3.5 h-3.5 text-[#F5C518]" />
                  Company & Scale Profile
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 bg-[#0A0A0A] p-4 rounded-2xl border border-[#222222]">
                  <div>
                    <span className="text-[10px] text-neutral-500 uppercase">Company</span>
                    <p className="font-semibold text-white mt-0.5">
                      {selectedLeadDetails.company || '—'}
                    </p>
                  </div>
                  <div>
                    <span className="text-[10px] text-neutral-500 uppercase">Website</span>
                    <p className="font-semibold text-white mt-0.5">
                      {selectedLeadDetails.website ? (
                        <a
                          href={selectedLeadDetails.website.startsWith('http') ? selectedLeadDetails.website : `https://${selectedLeadDetails.website}`}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[#F5C518] hover:underline flex items-center gap-1"
                        >
                          Visit <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      ) : (
                        '—'
                      )}
                    </p>
                  </div>
                  <div>
                    <span className="text-[10px] text-neutral-500 uppercase">Business Model</span>
                    <p className="font-semibold text-white mt-0.5">
                      {selectedLeadDetails.business_model || '—'}
                    </p>
                  </div>
                  <div>
                    <span className="text-[10px] text-neutral-500 uppercase">Team Size</span>
                    <p className="font-semibold text-white mt-0.5">
                      {selectedLeadDetails.team_size || '—'}
                    </p>
                  </div>
                </div>
              </div>

              {/* 4. Systems & Bottlenecks */}
              <div className="space-y-2">
                <h4 className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-[#F5C518]" />
                  Systems Architecture & Bottlenecks
                </h4>
                <div className="bg-[#0A0A0A] p-4 rounded-2xl border border-[#222222] space-y-3">
                  <div>
                    <span className="text-[10px] text-neutral-500 uppercase">Primary Focus Bottleneck</span>
                    <p className="font-bold text-[#F5C518] mt-0.5 text-sm">
                      {selectedLeadDetails.primary_bottleneck || selectedLeadDetails.service_interest || 'General Architecture'}
                    </p>
                  </div>

                  {selectedLeadDetails.tech_stack && selectedLeadDetails.tech_stack.length > 0 && (
                    <div>
                      <span className="text-[10px] text-neutral-500 uppercase block mb-1">
                        Client Tech Stack
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedLeadDetails.tech_stack.map((t, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-1 rounded-full bg-[#1A1A1A] border border-[#333333] text-white font-mono text-[11px]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedLeadDetails.message && (
                    <div>
                      <span className="text-[10px] text-neutral-500 uppercase block mb-1">
                        Client Description & Scope Notes
                      </span>
                      <p className="text-neutral-300 bg-[#141414] p-3 rounded-xl border border-[#262626] leading-relaxed">
                        {selectedLeadDetails.message}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* 5. Budget, Velocity & 90-Day ROI */}
              <div className="space-y-2">
                <h4 className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider flex items-center gap-1.5">
                  <DollarSign className="w-3.5 h-3.5 text-[#F5C518]" />
                  Commercial Alignment & ROI Goals
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 bg-[#0A0A0A] p-4 rounded-2xl border border-[#222222]">
                  <div>
                    <span className="text-[10px] text-neutral-500 uppercase">Budget Bracket</span>
                    <p className="font-bold text-white mt-0.5">
                      {selectedLeadDetails.budget_range || '—'}
                    </p>
                  </div>
                  <div>
                    <span className="text-[10px] text-neutral-500 uppercase">Kickoff Velocity</span>
                    <p className="font-semibold text-white mt-0.5">
                      {selectedLeadDetails.timeline || '—'}
                    </p>
                  </div>
                  <div>
                    <span className="text-[10px] text-neutral-500 uppercase">Target 90-Day ROI</span>
                    <p className="font-semibold text-white mt-0.5">
                      {selectedLeadDetails.target_roi || '—'}
                    </p>
                  </div>
                </div>
              </div>

              {/* 6. Outreach Activity History */}
              {selectedLeadDetails.outreach_notes && (
                <div className="space-y-2">
                  <h4 className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5 text-[#F5C518]" />
                    Outreach & Follow-Up Log
                  </h4>
                  <div className="p-4 rounded-2xl bg-[#0A0A0A] border border-[#222222] text-[11px]">
                    <pre className="text-neutral-300 whitespace-pre-wrap font-sans leading-relaxed">
                      {selectedLeadDetails.outreach_notes}
                    </pre>
                  </div>
                </div>
              )}
            </div>

            {/* Footer with quick action buttons */}
            <div className="p-4 border-t border-[#222222] bg-[#0E0E0E] flex items-center justify-between">
              <span className="text-[11px] text-neutral-500">
                Created: {new Date(selectedLeadDetails.created_at).toLocaleString()}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedLeadDetails(null)}
                  className="px-4 py-2 rounded-full text-neutral-400 hover:text-white text-xs cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const lead = selectedLeadDetails;
                    setSelectedLeadDetails(null);
                    setOutreachModalLead(lead);
                    applyRecoveryTemplate(lead);
                  }}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#F5C518] hover:bg-[#E5B70E] text-black font-bold text-xs shadow-md transition-all cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  Reach Out / Log Activity
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* OUTREACH LOGGING MODAL */}
      {outreachModalLead && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-xl bg-[#141414] border border-[#222222] rounded-3xl shadow-2xl overflow-hidden flex flex-col">
            <div className="p-6 border-b border-[#222222] bg-[#0E0E0E] flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-white tracking-tight">
                  Log Outreach with {outreachModalLead.name}
                </h3>
                <p className="text-xs text-neutral-400 mt-0.5">
                  {outreachModalLead.email} • {outreachModalLead.company || 'Private Client'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOutreachModalLead(null)}
                className="text-neutral-400 hover:text-white text-lg cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleOutreachSubmit} className="p-6 space-y-4">
              <div className="flex flex-wrap gap-2">
                {(['email', 'phone', 'linkedin', 'whatsapp', 'in_person'] as const).map((ch) => (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => setOutreachChannel(ch)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize transition-all cursor-pointer ${
                      outreachChannel === ch
                        ? 'bg-[#F5C518] text-black shadow-md'
                        : 'bg-[#1F1F1F] text-neutral-400 hover:text-white border border-[#2E2E2E]'
                    }`}
                  >
                    {ch.replace('_', ' ')}
                  </button>
                ))}
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold text-neutral-300">Outreach Message & Notes</label>
                  <button
                    type="button"
                    onClick={() => applyRecoveryTemplate(outreachModalLead)}
                    className="text-[11px] text-[#F5C518] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <Sparkles className="w-3 h-3" />
                    Load Pre-Built Template
                  </button>
                </div>
                <textarea
                  rows={6}
                  value={outreachNotes}
                  onChange={(e) => setOutreachNotes(e.target.value)}
                  placeholder="Paste email draft, call notes, or response summary..."
                  className="w-full px-4 py-3 rounded-2xl bg-[#0A0A0A] border border-[#2A2A2A] text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#F5C518] leading-relaxed"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-neutral-300 block mb-1.5">Update Pipeline Status</label>
                <select
                  value={outreachStatus}
                  onChange={(e) => setOutreachStatus(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] text-xs text-white focus:outline-none focus:border-[#F5C518]"
                >
                  <option value="contacted">Mark as Contacted</option>
                  <option value="in_progress">Move to In Progress (Call Scheduled)</option>
                  <option value="qualified">Qualified Strategy Lead</option>
                  <option value="proposal_sent">Proposal Sent</option>
                  <option value="closed_won">Closed / Won</option>
                  <option value="closed_lost">Closed / Lost</option>
                </select>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setOutreachModalLead(null)}
                  className="px-4 py-2 rounded-full text-neutral-400 hover:text-white text-xs cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmittingOutreach || !outreachNotes.trim()}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#F5C518] hover:bg-[#E5B70E] disabled:opacity-50 text-black font-bold text-xs shadow-md transition-all cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  {isSubmittingOutreach ? 'Saving...' : 'Save & Log to Journey'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CREATE LEAD MODAL */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-xl bg-[#141414] border border-[#222222] rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            <div className="p-6 border-b border-[#222222] bg-[#0E0E0E] flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-white tracking-tight">Add New Client Lead</h3>
                <p className="text-xs text-neutral-400 mt-0.5">Record a consultation inquiry manually</p>
              </div>
              <button
                type="button"
                onClick={() => setIsCreateModalOpen(false)}
                className="text-neutral-400 hover:text-white text-lg cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="p-6 overflow-y-auto space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-neutral-300 block mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={createForm.name}
                    onChange={(e) => setCreateForm({ ...createForm, name: e.target.value })}
                    placeholder="e.g. David Vance"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] text-white focus:outline-none focus:border-[#F5C518]"
                  />
                </div>
                <div>
                  <label className="font-bold text-neutral-300 block mb-1">Work Email *</label>
                  <input
                    type="email"
                    required
                    value={createForm.email}
                    onChange={(e) => setCreateForm({ ...createForm, email: e.target.value })}
                    placeholder="e.g. david@vancemedia.com"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] text-white focus:outline-none focus:border-[#F5C518]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-neutral-300 block mb-1">Company</label>
                  <input
                    type="text"
                    value={createForm.company}
                    onChange={(e) => setCreateForm({ ...createForm, company: e.target.value })}
                    placeholder="e.g. Vance Media Global"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] text-white focus:outline-none focus:border-[#F5C518]"
                  />
                </div>
                <div>
                  <label className="font-bold text-neutral-300 block mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={createForm.phone}
                    onChange={(e) => setCreateForm({ ...createForm, phone: e.target.value })}
                    placeholder="+1 555 0199"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] text-white focus:outline-none focus:border-[#F5C518]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-neutral-300 block mb-1">Traffic Origin</label>
                  <select
                    value={createForm.source}
                    onChange={(e) => setCreateForm({ ...createForm, source: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] text-white focus:outline-none focus:border-[#F5C518]"
                  >
                    <option value="direct">Direct Traffic</option>
                    <option value="google_serp">Google SERP</option>
                    <option value="linkedin">LinkedIn</option>
                    <option value="referral">Referral / Word of Mouth</option>
                  </select>
                </div>
                <div>
                  <label className="font-bold text-neutral-300 block mb-1">Budget Bracket</label>
                  <select
                    value={createForm.budget_range}
                    onChange={(e) => setCreateForm({ ...createForm, budget_range: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] text-white focus:outline-none focus:border-[#F5C518]"
                  >
                    <option value="$5,000 - $10,000">$5,000 - $10,000</option>
                    <option value="$10,000 - $25,000">$10,000 - $25,000</option>
                    <option value="$25,000 - $50,000">$25,000 - $50,000</option>
                    <option value="$50k+ Tier-1 Systems">$50k+ Tier-1 Systems</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="font-bold text-neutral-300 block mb-1">Service Required *</label>
                <select
                  value={createForm.service_interest}
                  onChange={(e) => setCreateForm({ ...createForm, service_interest: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] text-white focus:outline-none focus:border-[#F5C518]"
                >
                  <option value="AI Implementation Partner">AI Implementation Partner</option>
                  <option value="AI Consulting Partner">AI Consulting Partner</option>
                  <option value="Enterprise AI Implementation">Enterprise AI Implementation</option>
                  <option value="Forward Deployed Engineering">Forward Deployed Engineering</option>
                  <option value="Startup Accelerator">Startup Accelerator</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-neutral-300 block mb-1">Primary Architecture Challenge</label>
                <input
                  type="text"
                  value={createForm.primary_bottleneck}
                  onChange={(e) => setCreateForm({ ...createForm, primary_bottleneck: e.target.value })}
                  placeholder="e.g. Microservice latency & high memory consumption"
                  className="w-full px-3.5 py-2 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] text-white focus:outline-none focus:border-[#F5C518]"
                />
              </div>

              <div>
                <label className="font-bold text-neutral-300 block mb-1">Scope & Context Notes</label>
                <textarea
                  rows={3}
                  value={createForm.message}
                  onChange={(e) => setCreateForm({ ...createForm, message: e.target.value })}
                  placeholder="Initial discovery notes, client timeline, or requirements..."
                  className="w-full px-3.5 py-2 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] text-white focus:outline-none focus:border-[#F5C518]"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2 rounded-full text-neutral-400 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isCreatingLead || !createForm.name.trim() || !createForm.email.trim()}
                  className="px-5 py-2.5 rounded-full bg-[#F5C518] hover:bg-[#E5B70E] disabled:opacity-50 text-black font-bold text-xs shadow-md transition-all cursor-pointer"
                >
                  {isCreatingLead ? 'Creating...' : 'Create Lead'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
